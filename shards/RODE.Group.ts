function rodeCaster(file: string, name: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://update.rode.com/rc-app/${file}.zip`,
				nestedInstallerMatches: [`${name} (`],
			},
		],
		state: {
			source: 'response-header',
			url: `https://update.rode.com/rc-app/${file}.zip`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'RODE.RODECasterApp': rodeCaster('RODECaster_App_WIN', 'RODECaster App'),
	'RODE.RODECasterSeriesASIODriver': rodeCaster('asio/RODECasterASIO', 'RODECasterASIO'),
};
