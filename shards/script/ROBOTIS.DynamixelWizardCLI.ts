import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { compareVersions } from 'anthelion/helpers';

// ROBOTIS's version.json stays at 1.16.3, whose zip is gone, and nothing else lists the CLI's
// versions. apps.robotis.com answers only for existing files, so start from the newest version in
// winget-pkgs and probe the next patch, minor and major releases until none of them exists.
const url = (version: string) =>
	`https://apps.robotis.com/dxl_wizard2/cli/wizard-cli-${version}-windows-x64.zip`;

const exists = async (version: string) => {
	const { ok, status } = await fetch(url(version), { method: 'HEAD' });
	if (!ok && status !== 404) throw new Error(`${url(version)} answers ${status}`);
	return ok;
};

export default defineShard(async () => {
	const { data } = await githubClient.rest.repos.getContent({
		owner: 'microsoft',
		repo: 'winget-pkgs',
		path: 'manifests/r/ROBOTIS/DynamixelWizardCLI',
	});
	if (!Array.isArray(data)) throw new Error('Unexpected winget-pkgs listing');
	let version = data
		.filter((entry) => entry.type === 'dir' && /^\d+\.\d+\.\d+$/.test(entry.name))
		.map((entry) => entry.name)
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No Dynamixel Wizard CLI versions in winget-pkgs');

	for (;;) {
		const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
		// Newest first. Releases skip numbers (1.16.3 to 1.18.3), so look a few ahead.
		const candidates = [
			`${major + 1}.0.0`,
			...[2, 1].flatMap((step) => [3, 2, 1, 0].map((next) => `${major}.${minor + step}.${next}`)),
			...[3, 2, 1].map((step) => `${major}.${minor}.${patch + step}`),
		];
		let next: string | undefined;
		for (const candidate of candidates) {
			if (await exists(candidate)) {
				next = candidate;
				break;
			}
		}
		if (!next) break;
		version = next;
	}

	return {
		version,
		urls: () => [url(version)],
	};
});
