'use client'

import React, { useEffect, useState } from 'react'
import { decryptParams } from '@/lib/decrypt-params'
import { StandaloneShell } from '@/components/StandaloneShell'

const EXTENSION_ID_PRODUCTION = "aihpfgoknheimieofcfjiobnmddldjeb"
const EXTENSION_ID_LEGACY_PRODUCTION = "clgficggccelgifppbcaepjdkklfcefd"
const clientId = 'afc8d801-b77d-43db-a963-6a6993568749'
const clientSecret = '46e6a98e-6072-4385-a481-0de345d6f5e3'
const redirectUri = 'https://eazybe.com/integrate-hubspot-crm'
const scopes = ['crm.objects.contacts.read']
const optionalScopes = [
  'automation',
  'crm.lists.read',
  'crm.lists.write',
  'crm.objects.companies.read',
  'crm.objects.companies.write',
  'crm.objects.contacts.read',
  'crm.objects.contacts.write',
  'crm.schemas.companies.read',
  'crm.schemas.companies.write',
  'crm.schemas.contacts.read',
  'crm.schemas.contacts.write',
  'crm.schemas.deals.read',
  'crm.schemas.deals.write',
  'files.read',
  'files.write',
  'files.delete',
  'files.ui_hidden.read',
  'crm.objects.tickets.read',
  'crm.objects.tickets.write',
  'crm.schemas.tickets.read',
  'crm.schemas.tickets.write',
  'timeline.read',
  'timeline.write',
  'crm.objects.deals.read',
  'crm.objects.deals.write',
  'crm.objects.owners.read',
  'analytics.behavioral_events.send',
  'crm.objects.custom.write',
  'crm.objects.custom.read',
  'crm.schemas.custom.read',
  'crm.objects.leads.read',
  'sales-email-read',
]

const sendMessageToChromeExtension = (
  status: boolean,
  time: number = 10,
  extensionId: string = "aihpfgoknheimieofcfjiobnmddldjeb",
  key?: string
) => {
  setTimeout(() => {
    if ((window as any).chrome?.runtime) {
      const ids = [extensionId, EXTENSION_ID_PRODUCTION, EXTENSION_ID_LEGACY_PRODUCTION]
        .filter((id, index, arr): id is string => Boolean(id) && arr.indexOf(id) === index)

      ids.forEach((id) => {
        ;(window as any).chrome.runtime.sendMessage(
          id,
          { key: key ?? "HUBSPOT_CONNECTED" },
          (response: any) => { console.log("response:", response) }
        )
      })
    }
  }, time)
}

const getAuthToken = async (workspaceId: string) => {
  const authToken = localStorage.getItem("authToken")
  if (authToken) return authToken

  const res = await fetch(
    `https://cerberus.eazybe.com/prod/api/v2/auth/token-by-workspace?workspace_id=${workspaceId}`
  )
  const data = await res.json()
  return data?.access_token
}

interface MissingHubspotPermission {
  scope: string
  explanation?: string
}

/**
 * @function readRefusedPermissions
 * @description Reads the permissions the backend reported as missing when it refused a new HubSpot grant.
 * Any other answer, including an unreadable one, is not a refusal and keeps the existing flow.
 * @param {Response} response - Answer of the HubSpot connect request.
 * @returns {Promise<MissingHubspotPermission[] | null>} Missing permissions, or null when the grant was not refused.
 */
const readRefusedPermissions = async (response: Response): Promise<MissingHubspotPermission[] | null> => {
  const body: unknown = await response.json().catch(() => null)
  if (typeof body !== "object" || body === null) return null
  const { result, permissions } = body as { result?: unknown; permissions?: { status?: unknown; missingScopes?: unknown } }
  if (result !== false || permissions?.status !== "incomplete" || !Array.isArray(permissions.missingScopes)) return null
  return permissions.missingScopes.filter(
    (item): item is MissingHubspotPermission => typeof item === "object" && item !== null && typeof (item as MissingHubspotPermission).scope === "string"
  )
}

interface ExtensionRuntime {
  lastError?: unknown
  sendMessage: (extensionId: string, message: unknown, callback: (response: unknown) => void) => void
}

const EXTENSION_REPLY_TIMEOUT_MS = 2500

/**
 * @function askExtensionToShowRefusal
 * @description Asks the installed extension to show the refused connect itself. Only builds that know
 * the message answer with success; older builds reject it or stay silent, and the page then shows the error.
 * @param {string | undefined} extensionId - Extension that started this connect.
 * @returns {Promise<boolean>} Whether an extension took over showing the error.
 */
const askExtensionToShowRefusal = (extensionId?: string): Promise<boolean> => new Promise((resolve) => {
  const runtime = (window as unknown as { chrome?: { runtime?: ExtensionRuntime } }).chrome?.runtime
  const ids = [extensionId, EXTENSION_ID_PRODUCTION, EXTENSION_ID_LEGACY_PRODUCTION]
    .filter((id, index, arr): id is string => Boolean(id) && arr.indexOf(id) === index)
  if (!runtime || !ids.length) return resolve(false)

  let pending = ids.length
  const timer = setTimeout(() => resolve(false), EXTENSION_REPLY_TIMEOUT_MS)
  const answered = (accepted: boolean) => {
    pending -= 1
    if (!accepted && pending > 0) return
    clearTimeout(timer)
    resolve(accepted)
  }
  ids.forEach((id) => {
    try {
      runtime.sendMessage(id, { key: "HUBSPOT_CONNECT_REFUSED" }, (response) => {
        // Reading lastError marks an uninstalled or older extension as handled instead of logging an error.
        const failed = Boolean(runtime.lastError)
        answered(!failed && typeof response === "object" && response !== null && (response as { success?: unknown }).success === true)
      })
    } catch {
      answered(false)
    }
  })
})

/**
 * @function getBearerToken
 * @description Exchanges the HubSpot code through the backend and tells the extension HubSpot is connected.
 * When the backend refuses the grant for missing permissions, the extension shows the error and this tab
 * closes. An extension build that cannot show it is asked to re-read the permission status instead, and
 * the missing permissions are returned so the page can show the error and ask for a retry.
 * @param {string} authCode - HubSpot authorization code.
 * @returns {Promise<MissingHubspotPermission[] | null>} Missing permissions when the page must show the refusal, else null.
 */
const getBearerToken = async (authCode: string): Promise<MissingHubspotPermission[] | null> => {
  const workspaceId = localStorage.getItem("workspaceId")

  try {
    const authToken = workspaceId ? await getAuthToken(workspaceId) : null

    const response = await fetch(
      "https://cerberus.eazybe.com/prod/api/v2/hubspot",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({
          workspace_id: Number(workspaceId),
          grant_type: "authorization_code",
          code: authCode,
          redirect_uri: redirectUri,
          client_id: clientId,
          client_secret: clientSecret,
        }),
      }
    )

    const refused = await readRefusedPermissions(response)
    if (refused) {
      const extensionId = localStorage.getItem("extensionId")
      if (await askExtensionToShowRefusal(extensionId || undefined)) {
        setTimeout(() => { window.close() }, 1000)
        return null
      }
      sendMessageToChromeExtension(true, 500, extensionId || undefined, "GET_HUBSPOT_PERMISSIONS")
      return refused
    }

      ;(window as any).gtag?.("event", "Hubspotintegrated")
      ;(window as any).gtagAW?.("event", "Hubspotintegrated")
      const extensionId = localStorage.getItem("extensionId")
      sendMessageToChromeExtension(true, 500, extensionId || undefined)
      setTimeout(() => { window.close() }, 1000)
      return null
  } catch (error) {
    console.error("Error during getBearerToken:", error)
    ;(window as any).gtag?.("event", "Hubspotintegrated")
    ;(window as any).gtagAW?.("event", "Hubspotintegrated")
    const extensionId = localStorage.getItem("extensionId")
    sendMessageToChromeExtension(true, 500, extensionId || undefined)
    setTimeout(() => { window.close() }, 1000)
    return null
  }
}

const buildAuthUrl = () => {
  const baseUrl = 'https://app.hubspot.com/oauth/authorize'
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: scopes.join(' '),
    optional_scope: optionalScopes.join(' ')
  })
  return `${baseUrl}?${params.toString()}`
}

export default function IntegrateHubspotCrmPage() {
  const [refused, setRefused] = useState<MissingHubspotPermission[] | null>(null)

  useEffect(() => {
    const extractParams = async () => {
      const url = new URL(window.location.href)
      const urlParams = new URLSearchParams(url.search)
      const encryptedParams = urlParams.get("params")
      const urlParamsObject: Record<string, string> = {}

      if (encryptedParams) {
        try {
          const decrypted = decryptParams(encryptedParams)
          Object.assign(urlParamsObject, decrypted)
        } catch (error) {
          console.error("Error decrypting params:", error)
        }
      } else {
        urlParams.forEach((value, key) => { urlParamsObject[key] = value })
      }

      const workspaceId = urlParamsObject['workspaceid'] || null
      const email = urlParamsObject['user_email'] || null
      const extensionId = urlParamsObject['extensionId'] || null
      const authToken = urlParamsObject['authToken'] || null
      const autoConnect = urlParamsObject['connect'] === "true"

      if (workspaceId) localStorage.setItem("workspaceId", workspaceId)
      if (email) localStorage.setItem("email", email)
      if (extensionId) localStorage.setItem("extensionId", extensionId)
      if (authToken) localStorage.setItem("authToken", authToken)

      if (autoConnect) {
        window.location.href = buildAuthUrl()
        return
      }

      if (urlParamsObject?.code) {
        const missing = await getBearerToken(urlParamsObject.code)
        if (missing) setRefused(missing)
      }
    }

    extractParams()
  }, [])

  if (refused) {
    return (
      <StandaloneShell>
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-900">
            <h1 className="text-xl font-semibold">HubSpot was not connected</h1>
            <p className="mt-2 text-sm text-slate-600">
              Some required permissions were not granted. Connect again and allow all of these permissions.
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {refused.map(({ scope, explanation }) => (
                <li key={scope}>
                  <code className="break-all font-semibold">{scope}</code>
                  {explanation && <p className="mt-1 text-slate-600">{explanation}</p>}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 text-sm" onClick={() => window.close()}>
                Close
              </button>
              <button type="button" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white" onClick={() => { window.location.href = buildAuthUrl() }}>
                Connect again
              </button>
            </div>
          </div>
        </div>
      </StandaloneShell>
    )
  }

  return (
    <StandaloneShell>
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Connecting to HubSpot...</p>
        </div>
      </div>
    </StandaloneShell>
  )
}
