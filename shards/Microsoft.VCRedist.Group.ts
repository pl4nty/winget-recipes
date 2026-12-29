function vcRedist(id: number, arch: string, notes: string) {
	return defineShard({
		strategy: 'ms-download-center',
		version: {
			source: 'display',
		},
		msDownloadCenter: {
			id,
			regex: new RegExp(String.raw`^(?:vcredist_${arch}\.exe)$`, 'i'),
		},
		releaseNotes: {
			releaseNotesUrl: `https://support.microsoft.com/en-us/servicing/visual-studio/update/2017/${notes}`,
		},
	});
}

function v2013X(id: string, folder: string, arch: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			`https://download.visualstudio.microsoft.com/download/pr/${id}/${folder}/vcredist_${arch}.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://download.visualstudio.microsoft.com/download/pr/${id}/${folder}/vcredist_${arch}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

function v2005X(arch: string) {
	return defineShard({
		strategy: 'ms-download-center',
		version: {
			source: 'display',
		},
		msDownloadCenter: {
			id: 26347,
			regex: new RegExp(String.raw`^(?:vcredist_${arch}\.EXE)$`, 'i'),
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://support.microsoft.com/en-us/servicing/visual-studio/update/2017/01/ms11-025-description-of-the-security-update-for-visual-c-2005-sp1-redistributable-package-june-14-20',
		},
	});
}

export default {
	'Microsoft.VCRedist.2005.x64': v2005X('x64'),
	'Microsoft.VCRedist.2005.x86': v2005X('x86'),
	'Microsoft.VCRedist.2008.x64': vcRedist(
		26368,
		'x64',
		'04/ms11-025-description-of-the-security-update-for-visual-c-2008-sp1-redistributable-package-june-14-20',
	),
	'Microsoft.VCRedist.2008.x86': vcRedist(
		26368,
		'x86',
		'04/ms11-025-description-of-the-security-update-for-visual-c-2008-sp1-redistributable-package-june-14-20',
	),
	'Microsoft.VCRedist.2010.x64': vcRedist(
		26999,
		'x64',
		'01/ms11-025-description-of-the-security-update-for-visual-c-2010-service-pack-1-august-9-2011',
	),
	'Microsoft.VCRedist.2010.x86': vcRedist(
		26999,
		'x86',
		'01/ms11-025-description-of-the-security-update-for-visual-c-2010-service-pack-1-august-9-2011',
	),
	'Microsoft.VCRedist.2012.x64': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			'https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x64.exe',
		],
		state: {
			source: 'response-header',
			url: 'https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x64.exe',
			header: 'etag',
		},
		replace: true,
	}),
	'Microsoft.VCRedist.2012.x86': defineShard({
		strategy: 'ms-download-center',
		version: {
			source: 'product',
		},
		msDownloadCenter: {
			id: 30679,
			regex: /^(?:vcredist_x86\.exe)$/i,
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/visualstudio/releases/2012/vs2012-update4-vs#-visual-studio-2012-update-4',
		},
	}),
	'Microsoft.VCRedist.2013.x64': v2013X('10912041', 'cee5d6bca2ddbcd039da727bf4acb48a', 'x64'),
	'Microsoft.VCRedist.2013.x86': v2013X('10912113', '5da66ddebb0ad32ebd4b922fd82e8e25', 'x86'),
};
