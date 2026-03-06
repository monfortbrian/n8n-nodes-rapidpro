import type {
	IExecuteFunctions,
	IExecuteSingleFunctions,
	IHookFunctions,
	ILoadOptionsFunctions,
	IDataObject,
	IHttpRequestMethods,
	IHttpRequestOptions,
} from 'n8n-workflow';

type RapidProContext =
	| IHookFunctions
	| IExecuteFunctions
	| IExecuteSingleFunctions
	| ILoadOptionsFunctions;

/**
 * Make a single authenticated request to the RapidPro API.
 */
export async function rapidProApiRequest(
	this: RapidProContext,
	method: IHttpRequestMethods,
	endpoint: string,
	body: IDataObject = {},
	qs: IDataObject = {},
): Promise<IDataObject> {
	const credentials = await this.getCredentials('rapidProApi');
	const serverUrl = (credentials.serverUrl as string).replace(/\/$/, '');

	const options: IHttpRequestOptions = {
		method,
		url: `${serverUrl}/api/v2${endpoint}`,
		qs,
		body,
		json: true,
	};

	// Remove empty body for GET/DELETE
	if (method === 'GET' || method === 'DELETE') {
		delete options.body;
	}

	return this.helpers.httpRequestWithAuthentication.call(this, 'rapidProApi', options);
}

/**
 * Fetch all pages from a paginated RapidPro endpoint.
 * RapidPro uses cursor-based pagination via `next` URLs.
 */
export async function rapidProApiRequestAllItems(
	this: IExecuteFunctions,
	endpoint: string,
	qs: IDataObject = {},
): Promise<IDataObject[]> {
	const credentials = await this.getCredentials('rapidProApi');
	const serverUrl = (credentials.serverUrl as string).replace(/\/$/, '');

	const results: IDataObject[] = [];
	let nextUrl: string | null = `${serverUrl}/api/v2${endpoint}`;

	while (nextUrl) {
		const options: IHttpRequestOptions = {
			method: 'GET',
			url: nextUrl,
			qs: results.length === 0 ? qs : {}, // Only send qs on first request
			json: true,
		};

		const response = (await this.helpers.httpRequestWithAuthentication.call(
			this,
			'rapidProApi',
			options,
		)) as { results: IDataObject[]; next: string | null };

		results.push(...(response.results ?? []));
		nextUrl = response.next ?? null;
	}

	return results;
}

/**
 * Normalize a phone number to a RapidPro URN.
 * Accepts: +250788123456 | 250788123456 | tel:+250788123456
 */
export function normalizeUrn(input: string): string {
	const trimmed = input.trim();
	if (trimmed.startsWith('tel:') || trimmed.startsWith('whatsapp:') || trimmed.startsWith('telegram:')) {
		return trimmed;
	}
	// Strip any whitespace/dashes and prefix with tel:
	const digits = trimmed.replace(/[\s\-()]/g, '');
	const withPlus = digits.startsWith('+') ? digits : `+${digits}`;
	return `tel:${withPlus}`;
}
