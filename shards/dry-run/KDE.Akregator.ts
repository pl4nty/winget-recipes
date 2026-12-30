import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller('pim/akregator', 'master', /PIM_VERSION "(\d+(?:\.\d+)+)"/);
