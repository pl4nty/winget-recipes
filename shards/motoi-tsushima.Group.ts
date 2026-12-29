function motoiTsushima(name: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'motoi-tsushima',
			repo: 'mfsr',
			method: 'api-latest',
			assetRegex: new RegExp(String.raw`^${name}-win-x64-v[\d.]+\.zip$`, 'i'),
		},
	});
}

export default {
	'motoi-tsushima.mfprobe': motoiTsushima('mfprobe'),
	'motoi-tsushima.mfsr': motoiTsushima('mfsr'),
};
