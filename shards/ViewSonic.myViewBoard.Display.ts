import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ViewSonic.myViewBoard.Display', (version) => [
	`https://store2.myviewboard.com/uploads/Display/${version}/setup.msi`,
]);
