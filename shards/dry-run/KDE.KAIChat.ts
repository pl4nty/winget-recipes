import { ciInstaller } from '../../scripts/shards-lib/KDE';

export default ciInstaller('utilities/kaichat', /^\d+\.\d+$/, /KAICHAT_VERSION "(\d+(?:\.\d+)+)"/);
