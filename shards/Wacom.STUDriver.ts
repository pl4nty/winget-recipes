import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Wacom.STUDriver', (version) => [
	`https://cdn.wacom.com/u/marketplace/INK-SDK/faqs/stu/Wacom-STU-Driver-${version}.exe`,
]);
