function paragon(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://dl.paragon-software.com/demo/${file}_trial.msi`],
		state: {
			source: 'response-header',
			url: `https://dl.paragon-software.com/demo/${file}_trial.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Paragon.APFS': paragon('apfswin'),
	'Paragon.HFS+': paragon('hfs_win_uc'),
	'Paragon.LinuxFileSystems': paragon('linuxwin'),
};
