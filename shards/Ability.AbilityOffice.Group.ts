function abilityOffice(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://ability.com/ab10/msi/${file}_EN.msi`],
		state: {
			source: 'response-header',
			url: `https://ability.com/ab10/msi/${file}_EN.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

function abilityOfficeStatic(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://ability.com/ab8/msi/${file}_EN.msi`],
		state: {
			source: 'response-header',
			url: `https://ability.com/ab8/msi/${file}_EN.msi`,
			header: 'etag',
		},
	});
}

export default {
	'Ability.AbilityOffice.8.Professional': abilityOfficeStatic('AbilityPRO8'),
	'Ability.AbilityOffice.8.Standard': abilityOfficeStatic('AbilitySTD8'),
	'Ability.AbilityOffice.10.Professional': abilityOffice('AbilityPRO10'),
	'Ability.AbilityOffice.10.Standard': abilityOffice('AbilitySTD10'),
};
