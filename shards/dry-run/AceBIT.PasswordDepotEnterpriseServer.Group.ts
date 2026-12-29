function passwordDepotEnterpriseServer(folder: string, file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: `https://www.password-depot.de/download/${folder}/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'AceBIT.PasswordDepotEnterpriseServer.18': passwordDepotEnterpriseServer('v18', 'pwdsrv18'),
	'AceBIT.PasswordDepotEnterpriseServer.19': passwordDepotEnterpriseServer('v19', 'pwdsrv19'),
};
