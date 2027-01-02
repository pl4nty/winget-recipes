import { ciInstaller } from '../scripts/shards-lib/KDE';

export default ciInstaller('office/alkimia', 'master', /project\(alkimia VERSION (\d+(?:\.\d+)+)/);
