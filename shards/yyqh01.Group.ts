// The vendor republishes a single rolling snapshot release that keeps older installers too, and the
// version only appears in the asset names, so take the installer with the greatest version.
function snapshot(repo: string, tag: string, installer: RegExp) {
	return defineShard({
		strategy: async () => {
			const release = await Anthelion.getReleaseByTag({ owner: 'yyqh01', repo, tag });
			const [latest] = release.assets
				.flatMap((asset) => {
					const version = installer.exec(asset.name)?.[1];
					return version ? [{ version, url: asset.browser_download_url }] : [];
				})
				.sort((a, b) => Anthelion.compareVersions(b.version, a.version));
			if (!latest) throw new Error(`No installer asset in the ${repo} ${tag} release`);

			return { version: latest.version, data: { latest, release } };
		},
		urls: ({ data: { latest } }) => [{ url: latest.url, overrides: { Architecture: 'x64' } }],
		releaseNotes: ({ data: { release } }) => ({ releaseNotesUrl: release.html_url }),
	});
}

export default {
	'yyqh01.reaper_yyqh': snapshot(
		'reaper_yyqh_plugins',
		'Snapshot',
		/^reaper_yyqh\.(\d+(?:\.\d+)*)\.exe$/i,
	),
	'yyqh01.ReaperActuator': snapshot(
		'reaper_actuator',
		'snapshot',
		/^REAPERActionCommandActuator_\d{4}\.\d{2}\.\d{2}\.(\d+(?:\.\d+)*)\.exe$/i,
	),
};
