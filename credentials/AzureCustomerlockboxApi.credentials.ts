import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureCustomerlockboxApi implements ICredentialType {
        name = 'N8nDevAzureCustomerlockboxApi';

        displayName = 'Azure Customerlockbox API';

        icon: Icon = { light: 'file:../nodes/AzureCustomerlockbox/azure-customerlockbox.png', dark: 'file:../nodes/AzureCustomerlockbox/azure-customerlockbox.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Customerlockbox API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
