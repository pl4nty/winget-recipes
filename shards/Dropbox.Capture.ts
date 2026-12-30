import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Dropbox.Capture', (version) => [
	`https://edge.dropboxstatic.com/dbx-releng/products/dropbox-capture/${version}.0/win.x86_64/dropboxcapture-signed.appx`,
]);
