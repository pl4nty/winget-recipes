export default {
	'GIMP.GIMP': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.gimp.org/gimp_versions.json',
			regex:
				/"version":\s*"(?<version>(?<minor>\d+\.\d+)\.\d+)"[\s\S]*?"windows":\s*\[\s*\{[^}]*?"filename":\s*"(?<file>gimp-[^"]+-setup[^"]*\.exe)"/i,
		},
		urls: ['https://download.gimp.org/gimp/v{captures.minor}/windows/{captures.file}'],
	}),
	// GIMP 2.10 installers are rebuilt as gimp-<version>-setup-<n>.exe, so take the latest version's highest rebuild.
	'GIMP.GIMP.2': defineShard({
		strategy: async () => {
			const listing = await fetch('https://download.gimp.org/gimp/v2.10/windows/').then(
				(response) => response.text(),
			);
			const builds = [...listing.matchAll(/gimp-(2\.10\.\d+)-setup(?:-(\d+))?\.exe/g)].map(
				([file, version, rebuild]) => ({
					file: file!,
					version: version!,
					rebuild: Number(rebuild ?? 0),
				}),
			);
			const build = builds
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version) || a.rebuild - b.rebuild)
				.at(-1);
			if (!build) throw new Error('No GIMP 2.10 installer found');

			return { version: build.version, data: { build } };
		},
		urls: ({ data: { build } }) => [`https://download.gimp.org/gimp/v2.10/windows/${build.file}`],
	}),
	'GIMP.GIMP.Nightly': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.gimp.org/gimp_versions.json',
			regex:
				/"DEVELOPMENT":\s*\[\s*\{\s*"version":\s*"(?<version>(?<major>\d+)\.(?<minor>\d+)\.[^"]+)"[\s\S]*?"windows":\s*\[\s*\{[\s\S]*?"filename":\s*"(?<file>[^"]+\.exe)"/i,
		},
		urls: [
			'https://download.gimp.org/gimp/v{captures.major}.{captures.minor}/windows/{captures.file}',
		],
	}),
};
