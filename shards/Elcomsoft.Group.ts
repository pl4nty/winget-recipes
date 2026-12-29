function elcomsoft(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://download.elcomsoft.com/${file}_setup_en.msi`],
		state: {
			source: 'response-header',
			url: `https://download.elcomsoft.com/${file}_setup_en.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Elcomsoft.AdvancedEFSPasswordRecovery': elcomsoft('aefsdr'),
	'Elcomsoft.AdvancedPDFPasswordRecovery': elcomsoft('apdfpr'),
	'Elcomsoft.ArchivePassword': elcomsoft('archpr'),
	'Elcomsoft.BlackberryBackup': elcomsoft('ebbe'),
	'Elcomsoft.CloudeXplorer': elcomsoft('ecx'),
	'Elcomsoft.eXplorerforWhatsApp': elcomsoft('exwa'),
	'Elcomsoft.ForensicDiskDecryptor': elcomsoft('efdd'),
	'Elcomsoft.IMPassword': elcomsoft('aimpr'),
	'Elcomsoft.InternetPassword': elcomsoft('einpb'),
	'Elcomsoft.IntuitPassword': elcomsoft('ainpr'),
	'Elcomsoft.PasswordDigger': elcomsoft('epd'),
	'Elcomsoft.PasswordRecovery': elcomsoft('edpr'),
	'Elcomsoft.PhoneBreaker': elcomsoft('eppb'),
	'Elcomsoft.PhoneViewer': elcomsoft('epv'),
	'Elcomsoft.ProactivePasswordAuditor': elcomsoft('ppa'),
	'Elcomsoft.SagePassword': elcomsoft('asapr'),
	'Elcomsoft.SQLPassword': elcomsoft('asqlpr'),
	'Elcomsoft.WirelessSecurityAuditor': elcomsoft('ewsa'),
};
