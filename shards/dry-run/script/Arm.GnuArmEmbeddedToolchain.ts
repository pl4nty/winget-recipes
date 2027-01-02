import { defineShard } from 'anthelion';
import { compareVersions } from 'anthelion/helpers';

const project = 'https://gitlab.arm.com/api/v4/projects/tooling%2Fgnu-toolchains-for-arm/packages';

// Arm publishes releases to its GitLab package registry. Older branches also get new releases there, so sort by version.
export default defineShard(async () => {
	const response = await fetch(`${project}?package_name=gnu-toolchain&order_by=created_at&sort=desc&per_page=100`);
	if (!response.ok) throw new Error(`Failed to list packages: ${response.status}`);
	const packages: { version: string }[] = await response.json();
	const release = packages
		.map(({ version }) => version)
		.filter((version) => /^\d+\.\d+\.rel\d+$/.test(version))
		.sort((a, b) => compareVersions(a.replace('rel', ''), b.replace('rel', '')))
		.at(-1);
	if (!release) throw new Error('No release found');

	return {
		version: release.replace('rel', 'Rel'),
		urls: () => [
			`${project}/generic/gnu-toolchain/${release}/arm-gnu-toolchain-${release}-mingw-w64-x86_64-arm-none-eabi.msi`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://gitlab.arm.com/tooling/gnu-toolchains-for-arm/-/blob/releases/${release}/release_notes.md`,
		},
	};
});
