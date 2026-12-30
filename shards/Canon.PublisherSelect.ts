import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Canon.PublisherSelect', (version) => [
	`https://supportfiles.cpp.canon/publisherselect3/PublisherSelect_${version}.exe`,
]);
