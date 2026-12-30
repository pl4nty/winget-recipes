import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller(
	'office/marknote',
	'master',
	/RELEASE_SERVICE_VERSION "(\d+(?:\.\d+)+)"/,
);
