import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Zoho.Meeting', (version) => [
	`https://d1ctjwn89mb7yf.cloudfront.net/agent/${version}/ZohoMeetingInstaller.exe`,
]);
