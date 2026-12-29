function vwsPython(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'VWS-Python',
			repo: 'vws-cli',
		},
		urls: [`https://github.com/VWS-Python/vws-cli/releases/download/{version}/${file}-windows.exe`],
	});
}

export default {
	'VWSPython.vuforia-cloud-reco': vwsPython('vuforia-cloud-reco'),
	'VWSPython.vumark': vwsPython('vumark'),
	'VWSPython.vws-cli': vwsPython('vws'),
};
