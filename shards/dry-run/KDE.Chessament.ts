import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller(
	'games/chessament',
	'master',
	/project\(chessament VERSION (\d+(?:\.\d+)+)/,
);
