import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Dell.DisplayAndPeripheralManager', (version) => [
	`https://dl.dell.com/FOLDER14474164M/1/DDPM-Setup_${version}.exe`,
]);
