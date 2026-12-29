// The list is not sorted by version, and only the page number selects its parts.
// OpenLogic writes the out-of-cycle builds (21.0.13.1+2) as 21.0.13.2, which is lower than 21.0.13.9, so only regular builds count.
function openJDK(major: number, file: 'openlogic-openjdk' | 'openlogic-openjdk-jre') {
	return defineShard({
		strategy: async () => {
			const pages = await Promise.all(
				Array.from({ length: 8 }, (_, page) =>
					Anthelion.ky(`https://www.openlogic.com/openjdk-downloads?page=${page}`).text(),
				),
			);
			const latest = [
				...pages
					.join('\n')
					.matchAll(new RegExp(`${file}-(${major}\\.\\d+\\.\\d+)\\+(\\d+)-windows-x64\\.msi`, 'g')),
			]
				.map(([, release, build]) => ({ release, build, version: `${release}.${build}` }))
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
				.at(-1);
			if (!latest) throw new Error(`No OpenLogic OpenJDK ${major} installer found`);

			return { version: latest.version, data: { path: `${latest.release}+${latest.build}` } };
		},
		urls: ({ data: { path } }) => [
			`https://builds.openlogic.com/downloadJDK/${file}/${path}/${file}-${path}-windows-x64.msi`,
		],
	});
}

export default {
	'OpenLogic.OpenJDK.11.JDK': openJDK(11, 'openlogic-openjdk'),
	'OpenLogic.OpenJDK.11.JRE': openJDK(11, 'openlogic-openjdk-jre'),
	'OpenLogic.OpenJDK.17.JDK': openJDK(17, 'openlogic-openjdk'),
	'OpenLogic.OpenJDK.17.JRE': openJDK(17, 'openlogic-openjdk-jre'),
	'OpenLogic.OpenJDK.21.JDK': openJDK(21, 'openlogic-openjdk'),
	'OpenLogic.OpenJDK.21.JRE': openJDK(21, 'openlogic-openjdk-jre'),
	'OpenLogic.OpenJDK.25.JDK': openJDK(25, 'openlogic-openjdk'),
	'OpenLogic.OpenJDK.25.JRE': openJDK(25, 'openlogic-openjdk-jre'),
};
