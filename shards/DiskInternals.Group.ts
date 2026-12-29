function diskInternals(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [`https://eu.diskinternals.com/download/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://eu.diskinternals.com/download/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

function diskInternalsPageMatch(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.diskinternals.com/${page}/`,
			regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
		},
		urls: [`https://eu.diskinternals.com/download/${file}.exe`],
	});
}

export default {
	'DiskInternals.AccessRecovery': diskInternals('Access_Recovery'),
	'DiskInternals.AddressBookRecovery': diskInternals('WAB_Recovery'),
	'DiskInternals.BootableRecoveryCD': diskInternals('Boot_CD'),
	'DiskInternals.CD-DVDRecovery': diskInternalsPageMatch('cd-dvd-recovery', 'CD_DVD_Recovery'),
	'DiskInternals.MailRecovery': diskInternals('Mail_Recovery'),
	'DiskInternals.MailRecoveryExpress': diskInternals('Mail_Recovery_Express'),
	'DiskInternals.MSSQLRecovery': diskInternals('MSSQL_Recovery'),
	'DiskInternals.MySQLRecovery': diskInternals('MySQL_Recovery'),
	'DiskInternals.OutlookRecovery': diskInternals('Outlook_Recovery'),
	'DiskInternals.RecoveryServer': diskInternalsPageMatch('recovery-server', 'DiskInternals_Server'),
	'DiskInternals.ZIPRepair': diskInternals('zip_repair'),
};
