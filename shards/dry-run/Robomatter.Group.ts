function robotVirtualWorlds(regex: RegExp) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.robotvirtualworlds.com/',
			regex,
		},
		version: '{version}.{captures.b}.{captures.c}',
		urls: ['https://www.robotvirtualworlds.com/{captures.path}'],
	});
}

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

function robotVirtualWorldsV(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.robotvirtualworlds.com/',
			regex: new RegExp(
				String.raw`href="(?<path>files\/competition-worlds\/RVW_${name}_(?<version>\d+(?:\.\d+)+)\.exe)"`,
				'i',
			),
		},
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://www.robotvirtualworlds.com/{captures.path}',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
	});
}

export default {
	'Robomatter.ROBOTC.LEGOMindstorms': robotc('ROBOTCforLEGOMindstorms'),
	'Robomatter.ROBOTC.VEXRobotics': robotc('ROBOTCforVEXRobotics'),
	'Robomatter.RobotVirtualWorlds.ChallengePack': robotVirtualWorlds(
		/href="(?<path>files\/curriculum\/RVWLevelPack_RVWChallengePack(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.LevelBuilder': robotVirtualWorlds(
		/href="(?<path>files\/tools\/RVWLevelPack_RVWLevelBuilder(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.MiniUrbanChallenge': robotVirtualWorlds(
		/href="(?<path>files\/competition-worlds\/RVWLevelPack_MiniUrbanChallenge(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.OperationReset': robotVirtualWorlds(
		/href="(?<path>files\/games\/RVWLevelPack_OperationReset_(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.PalmIslandLuauEdition': robotVirtualWorlds(
		/href="(?<path>files\/games\/RVWLevelPack_PalmIslandLuauEdition_(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.RuinsOfAtlantis': robotVirtualWorlds(
		/href="(?<path>files\/games\/RVWLevelPack_RuinsOfAtlantis(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	),
	'Robomatter.RobotVirtualWorlds.VEXIQHighrise': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.robotvirtualworlds.com/',
			regex:
				/href="(?<path>files\/games\/RVWLevelPack_VEX_Highrise(?<version>\d)(?<minor>\d)(?<patch>\d+)[a-z]?\.exe)"/i,
		},
		version: '{version}.{captures.minor}.{captures.patch}',
		urls: [
			{
				url: 'https://www.robotvirtualworlds.com/{captures.path}',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		replace: true,
	}),
	'Robomatter.RobotVirtualWorlds.VEXIQNextLevel': robotVirtualWorldsV('VEXIQ_Next_Level'),
	'Robomatter.RobotVirtualWorlds.VRCTurningPoint': robotVirtualWorldsV('VRC_Turning_Point'),
};
