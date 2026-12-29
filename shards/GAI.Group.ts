function gai(page: string, file: string) {
	return defineShard({
		strategy: 'json',
		json: {
			url: `https://webpath.iche2.com/app/${page}/download.json`,
			path: 'windows.Official.ver',
		},
		urls: [`https://webpath.iche2.com/release/${file}-{version}-Setup.exe`],
	});
}

export default {
	'GAI.ChaBox': gai('chabox', 'ChaBox'),
	'GAI.FileShows': gai('fileshows', 'FileShows'),
};
