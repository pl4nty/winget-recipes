export default {
	'AdoptOpenJDK.OpenJDK.8': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk8-binaries',
			method: 'api-list',
			tagRegex: /^jdk8u(?=\d+-b\d+$)/,
			perPage: 100,
		},
		version: '8.0.{version|-b|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk8-binaries/releases/download/{github.rawTag}/OpenJDK8U-jdk_x64_windows_hotspot_8u{version|-|}.msi',
			'https://github.com/AdoptOpenJDK/openjdk8-binaries/releases/download/{github.rawTag}/OpenJDK8U-jdk_x86-32_windows_hotspot_8u{version|-|}.msi',
		],
	}),
	// The archived repository lists releases by creation date, and jdk-11.0.9.1+1 was published after jdk-11.0.11+9,
	// so the newest HotSpot GA tag has to be picked by version.
	'AdoptOpenJDK.OpenJDK.11': defineShard({
		strategy: async () => {
			const releases = await Anthelion.github.paginate(Anthelion.github.rest.repos.listReleases, {
				owner: 'AdoptOpenJDK',
				repo: 'openjdk11-binaries',
				per_page: 100,
			});
			const latest = releases
				.filter(
					(release) =>
						!release.draft &&
						!release.prerelease &&
						/^jdk-\d+(?:\.\d+)*\+\d+$/.test(release.tag_name),
				)
				.map((release) => {
					const [feature = '', build = ''] = release.tag_name.slice(4).split('+');
					// Pad the feature version (jdk-11+28 is 11.0.0) so the build number is not compared as a minor version.
					const key = [...feature.split('.'), '0', '0']
						.slice(0, Math.max(3, feature.split('.').length))
						.join('.');
					return { tag: release.tag_name, version: `${feature}.${build}`, key: `${key}.${build}` };
				})
				.sort((a, b) => Anthelion.compareVersions(a.key, b.key))
				.at(-1);
			if (!latest) throw new Error('No HotSpot GA release found');
			const file = `OpenJDK11U-jdk_x64_windows_hotspot_${latest.tag.slice(4).replace('+', '_')}.msi`;

			return { version: latest.version, data: { latest, file } };
		},
		urls: ({ data: { latest, file } }) => [
			`https://github.com/AdoptOpenJDK/openjdk11-binaries/releases/download/${latest.tag}/${file}`,
		],
	}),
	'AdoptOpenJDK.OpenJDK.14': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk14-binaries',
			method: 'api-list',
			tagRegex: /^jdk-(?=\d+(?:\.\d+)*\+\d+$)/,
			perPage: 100,
		},
		version: '{version|+|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk14-binaries/releases/download/{github.rawTag}/OpenJDK14U-jdk_x64_windows_hotspot_{version|+|_}.msi',
		],
	}),
	'AdoptOpenJDK.OpenJDK.15': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk15-binaries',
			method: 'api-list',
			tagRegex: /^jdk-(?=\d+(?:\.\d+)*\+\d+$)/,
			perPage: 100,
		},
		version: '{version|+|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk15-binaries/releases/download/{github.rawTag}/OpenJDK15U-jdk_x64_windows_hotspot_{version|+|_}.msi',
		],
	}),
	// The repository mixes HotSpot and OpenJ9 releases; OpenJ9 tags carry an
	// "_openj9-<vm version>" suffix, which PackageVersion (16.0.1.9) drops.
	'AdoptOpenJDK.OpenJDK.16.OpenJ9': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'AdoptOpenJDK',
				repo: 'openjdk16-binaries',
				tagRegex: /_openj9-\d+(?:\.\d+)+$/,
				perPage: 30,
			});
			const {
				captures: { version, build },
			} = Anthelion.match(
				release.rawTag,
				/^jdk-(?<version>\d+(?:\.\d+)*)\+(?<build>\d+)_openj9-/,
				'No OpenJ9 release found',
			);
			const urls = release
				.urls()
				.filter((url) => /OpenJDK16U-jdk_x64_windows_openj9_[^/]+\.msi$/.test(url));
			if (urls.length === 0) throw new Error(`No OpenJ9 x64 MSI in ${release.rawTag}`);

			return { version: `${version}.${build}`, data: { urls } };
		},
		urls: ({ data: { urls } }) => urls,
	}),
	'AdoptOpenJDK.OpenJDK.17': defineShard({
		strategy: 'github-release',
		version: {
			source: 'display',
		},
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk17-binaries',
			method: 'api-list',
			kind: 'all',
			assetRegex:
				/^(?:OpenJDK\-jdk_x64_windows_hotspot_\d+\-\d+\-\d+\-\d+\-\d+\.msi|OpenJDK\-jdk_x86\-\d+_windows_hotspot_\d+\-\d+\-\d+\-\d+\-\d+\.msi)$/i,
		},
	}),
	'AdoptOpenJDK.OpenJDK.17.OpenJ9': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk17-binaries',
			method: 'api-list',
			kind: 'prerelease',
			assetRegex: /^OpenJDK-jdk_x64_windows_openj9_[\d-]+\.msi$/i,
		},
		version: {
			source: 'display',
		},
	}),
};
