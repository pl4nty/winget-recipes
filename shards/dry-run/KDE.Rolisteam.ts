import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller(
	'rolisteam/rolisteam',
	/^release-\d+\.\d+$/,
	/project\(rolisteam VERSION (\d+\.\d+)/,
);
