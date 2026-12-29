// RubyInstaller publishes every Ruby series from one repository, so pick the greatest release of the
// series (tags like RubyInstaller-3.0.7-1, which the built-in strategies can't sort). The older
// series are not on the first page of releases, so read all pages.
function rubyInstaller(series: string, installer: 'rubyinstaller' | 'rubyinstaller-devkit') {
	return defineShard({
		strategy: async () => {
			const releases = await Anthelion.github.paginate(Anthelion.github.rest.repos.listReleases, {
				owner: 'oneclick',
				repo: 'rubyinstaller2',
				per_page: 100,
			});
			const version = releases
				.filter((release) => !release.draft && !release.prerelease)
				.map((release) => /^RubyInstaller-(\d+\.\d+\.\d+-\d+)$/i.exec(release.tag_name)?.[1])
				.filter((version) => version !== undefined)
				.filter((version) => version.startsWith(`${series}.`))
				.sort((a, b) => Anthelion.compareVersions(a.replace('-', '.'), b.replace('-', '.')))
				.at(-1);
			if (!version) throw new Error(`No RubyInstaller ${series}.x release found`);
			const base = `https://github.com/oneclick/rubyinstaller2/releases/download/RubyInstaller-${version}`;

			return { version, data: { base } };
		},
		urls: ({ version, data: { base } }) => [
			`${base}/${installer}-${version}-x86.exe`,
			`${base}/${installer}-${version}-x64.exe`,
		],
	});
}

export default {
	'RubyInstallerTeam.Ruby.3.0': rubyInstaller('3.0', 'rubyinstaller'),
	'RubyInstallerTeam.RubyWithDevKit.2.7': rubyInstaller('2.7', 'rubyinstaller-devkit'),
	'RubyInstallerTeam.RubyWithDevKit.3.0': rubyInstaller('3.0', 'rubyinstaller-devkit'),
	'RubyInstallerTeam.RubyWithDevKit.3.1': rubyInstaller('3.1', 'rubyinstaller-devkit'),
};
