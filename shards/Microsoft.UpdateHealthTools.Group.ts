import { updateHealthTools } from '../scripts/shards-lib/UpdateHealthTools';

export default {
	'Microsoft.UpdateHealthTools': updateHealthTools('Windows 11 22H2+'),
	'Microsoft.UpdateHealthTools.W10': updateHealthTools('Windows 10'),
	'Microsoft.UpdateHealthTools.W11-21H2': updateHealthTools('Windows 11 21H2'),
};
