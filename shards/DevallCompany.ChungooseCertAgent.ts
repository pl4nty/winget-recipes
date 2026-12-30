import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'DevallCompany.ChungooseCertAgent',
	(version) => [
		`https://etax.chungoose.kr/download/cert-agent/releases/${version}/chungoose-cert-agent-setup.exe`,
	],
	{ overrides: { Architecture: 'x64' } },
);
