import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class RapidProApi implements ICredentialType {
	name = 'rapidProApi';

	displayName = 'RapidPro API';

	icon: Icon = 'file:../icons/rapidpro.svg';

	documentationUrl = 'https://rapidpro.io/api/v2/';

	properties: INodeProperties[] = [
		{
			displayName: 'Server URL',
			name: 'serverUrl',
			type: 'string',
			default: 'https://rapidpro.io',
			placeholder: 'https://rapidpro.io',
			description:
				'Your RapidPro instance URL. Use https://rapidpro.io for the cloud version or your own self-hosted server URL.',
		},
		{
			displayName: 'API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description:
				'API Token from your RapidPro account. Go to Account Settings → API Token to find it.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Token {{$credentials?.apiToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials?.serverUrl}}',
			url: '/api/v2/org.json',
			method: 'GET',
		},
	};
}