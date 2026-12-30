function robotc(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.robotvirtualworlds.com/',
			regex: new RegExp(
				String.raw`href="(?<path>files\/free-trial\/${name}_(?<version>\d+)Release[^"]*\.exe)"`,
				'i',
			),
		},
		version: {
			source: 'product',
		},
		urls: ['https://www.robotvirtualworlds.com/{captures.path| |%20}'],
	});
}

export default {
	'Robomatter.ROBOTC.LEGOMindstorms': robotc('ROBOTCforLEGOMindstorms'),
	'Robomatter.ROBOTC.VEXRobotics': robotc('ROBOTCforVEXRobotics'),
};
