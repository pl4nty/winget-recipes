import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('BenQ.InstaShare', (version) => [
	`https://esupportdownload.benq.com/esupport/PUBLIC%20DISPLAY%20PRODUCT/Software/InstaShare/InstaShare_for%20Windows_v${version}_Windows_230330163335.zip`,
]);
