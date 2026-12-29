function binbat(file: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'binbat',
			repo: 'live777',
		},
		urls: [
			`https://github.com/binbat/live777/releases/download/v{version}/${file}-v{version}-i686-pc-windows-msvc.${extension}`,
			`https://github.com/binbat/live777/releases/download/v{version}/${file}-v{version}-x86_64-pc-windows-msvc.${extension}`,
			`https://github.com/binbat/live777/releases/download/v{version}/${file}-v{version}-aarch64-pc-windows-msvc.${extension}`,
		],
	});
}

export default {
	'binbat.live777': binbat('live777', 'zip'),
	'binbat.liveman': binbat('liveman', 'zip'),
	'binbat.net4mqtt': binbat('net4mqtt', 'exe'),
	'binbat.whepfrom': binbat('whepfrom', 'exe'),
	'binbat.whipinto': binbat('whipinto', 'exe'),
};
