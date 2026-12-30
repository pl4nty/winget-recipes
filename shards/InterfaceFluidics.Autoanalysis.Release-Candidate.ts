import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'InterfaceFluidics.Autoanalysis.Release-Candidate',
	(version) => [
		`https://apps.interfacefluidics.com/autoanalysis/release-candidate/${version}/autoanalysis-${version}.msix`,
	],
	{ overrides: { InstallerType: 'msix' } },
);
