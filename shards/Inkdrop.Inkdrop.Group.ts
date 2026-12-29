export default {
	'Inkdrop.Inkdrop': defineShard({
		strategy: 'electron-builder',
		electronBuilder: {
			url: 'https://dist.inkdrop.app/releases/latest.yml',
		},
		urls: ['https://dist.inkdrop.app/releases/inkdrop-{version}-windows.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://docs.inkdrop.app/releases',
		},
	}),
	'Inkdrop.Inkdrop.Portable': defineShard({
		strategy: 'json',
		json: {
			url: 'https://api.inkdrop.app/download/latest',
			path: 'version',
		},
		urls: ['https://dist.inkdrop.app/releases/inkdrop-{version}-x64-windows.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://docs.inkdrop.app/releases',
		},
	}),
};
