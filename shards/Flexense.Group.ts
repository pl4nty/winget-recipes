function flexense(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.${page}.com/downloads.html`,
			regex: new RegExp(String.raw`setups\/${name}_setup_v(\d+(?:\.\d+)+)\.exe`, 'i'),
		},
		urls: [
			{
				url: `https://www.${page}.com/setups/${name}_setup_v{version}.exe`,
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: `https://www.${page}.com/setups_x64/${name}_setup_v{version}_x64.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.${page}.com/news.html`,
		},
	});
}

function flexensePageMatch(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.${page}.com/downloads.html`,
			regex: new RegExp(String.raw`setups\/${name}_setup_v(\d+(?:\.\d+)+)\.exe`, 'i'),
		},
		urls: [
			`https://www.${page}.com/setups/${name}_setup_v{version}.exe`,
			`https://www.${page}.com/setups_x64/${name}_setup_v{version}_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.${page}.com/news.html`,
		},
	});
}

export default {
	'Flexense.DiskBossEnterprise': flexense('diskboss', 'diskbossent'),
	'Flexense.DiskBossServer': flexense('diskboss', 'diskbosssrv'),
	'Flexense.DiskPulseEnterprise': flexense('diskpulse', 'diskpulseent'),
	'Flexense.DiskPulseServer': flexense('diskpulse', 'diskpulsesrv'),
	'Flexense.DiskSavvyEnterprise': flexense('disksavvy', 'disksavvyent'),
	'Flexense.DiskSavvyServer': flexense('disksavvy', 'disksavvysrv'),
	'Flexense.DiskSorterEnterprise': flexensePageMatch('disksorter', 'disksorterent'),
	'Flexense.DiskSorterServer': flexensePageMatch('disksorter', 'disksortersrv'),
	'Flexense.DupScoutEnterprise': flexense('dupscout', 'dupscoutent'),
	'Flexense.DupScoutServer': flexense('dupscout', 'dupscoutsrv'),
	'Flexense.SyncBreezeEnterprise': flexense('syncbreeze', 'syncbreezeent'),
	'Flexense.SyncBreezeServer': flexense('syncbreeze', 'syncbreezesrv'),
	'Flexense.SysGauge': flexensePageMatch('sysgauge', 'sysgauge'),
	'Flexense.SysGaugePro': flexensePageMatch('sysgauge', 'sysgaugepro'),
	'Flexense.SysGaugeServer': flexensePageMatch('sysgauge', 'sysgaugesrv'),
	'Flexense.VXSearchEnterprise': flexensePageMatch('vxsearch', 'vxsearchent'),
	'Flexense.VXSearchServer': flexensePageMatch('vxsearch', 'vxsearchsrv'),
};
