import type { INodeProperties } from 'n8n-workflow';
import { contactCreateDescription } from './create';
import { contactUpdateDescription } from './update';
import { contactGetDescription, contactGetManyDescription } from './get';

export const contactDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['contact'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a contact',
				description: 'Register a new contact - patient, farmer, health worker, or citizen',
				routing: { request: { method: 'POST', url: '/contacts.json' } },
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a contact',
				description: 'Permanently delete a contact and all their flow history',
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a contact',
				description: 'Retrieve a single contact by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/contacts.json?uuid={{$parameter["uuid"]}}',
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many contacts',
				description: 'Retrieve multiple contacts with optional filters',
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a contact',
				description: 'Update an existing contact by UUID or phone number',
			},
		],
		default: 'create',
	},
	{
		displayName: 'UUID',
		name: 'uuid',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['contact'], operation: ['delete'] } },
		description: 'UUID of the contact to delete',
	},
	...contactCreateDescription,
	...contactUpdateDescription,
	...contactGetDescription,
	...contactGetManyDescription,
];