import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller('office/tellico', /^\d+\.\d+$/, /TELLICO_VERSION "(\d+(?:\.\d+)+)/);
