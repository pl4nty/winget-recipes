function ooSoftware(name: string, folder: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/download',
			regex: new RegExp(
				String.raw`\/download\/current\/${name}"[^>]*>[^<]*<\/a><\/span><span class="downloads__build"[^>]*>Version (\d+(?:\.\d+)+)<`,
				'i',
			),
		},
		urls: [
			`https://package.oo-software.com/winget/${folder}/{version}/${name}_{version}_premium_x64.msi`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.oo-software.com/en/${notes}/changelog`,
		},
	});
}

function safeErase(name: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/download',
			regex: new RegExp(
				String.raw`\/download\/current\/${name}"[^>]*>[^<]*<\/a><\/span><span class="downloads__build"[^>]*>Version (\d+(?:\.\d+)+)<`,
				'i',
			),
		},
		urls: [
			`https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_${file}_eng_x64.msi`,
			`https://package.oo-software.com/winget/safeerase/{version}/oosafeerase_{version}_${file}_deu_x64.msi`,
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.oo-software.com/en/safeerase-hard-drive-data-secure-deletion/changelog',
		},
	});
}

export default {
	'OO-Software.DiskCommander.Premium': ooSoftware(
		'oodiskcommander',
		'diskcommander',
		'oodiskcommander',
	),
	'OO-Software.SafeErase.Professional': safeErase('oosafeerasepro', 'pro'),
	'OO-Software.SafeErase.Server': safeErase('oosafeerasesrv', 'server'),
	'OO-Software.ShutUp10': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.oo-software.com/en/shutup10/changelog',
			regex: /Version: (?<version>\d+\.\d+\.\d+)<br/i,
		},
		urls: [
			'https://package.oo-software.com/winget/shutup10/{version}/ooshutup10_{version}_x86.exe',
			'https://package.oo-software.com/winget/shutup10/{version}/ooshutup10_{version}_x64.exe',
			'https://package.oo-software.com/winget/shutup10/{version}/ooshutup10_{version}_arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.oo-software.com/en/shutup10/changelog',
		},
	}),
	'OO-Software.ShutUp10.Premium': ooSoftware('ooshutup10', 'shutup10', 'shutup10'),
};
