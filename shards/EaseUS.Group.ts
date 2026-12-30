import { nextVersion } from '../scripts/shards-lib/nextVersion';

// EaseUS publishes no version anywhere: the download button serves a dated web stub, and only the
// full offline installer keeps a versioned URL that answers 403 until a build exists.
export default {
	'EaseUS.ChatTrans': nextVersion('EaseUS.ChatTrans', (version) => [
		`https://d1.easeus.com/chattrans/ChatTrans${version}_trial.exe`,
	]),
	'EaseUS.MobiMover': nextVersion('EaseUS.MobiMover', (version) => [
		`https://d1.easeus.com/mobimover/MobiMover${version}_free_A.exe`,
	]),
	'EaseUS.RecExperts': nextVersion('EaseUS.RecExperts', (version) => [
		`https://d1.easeus.com/ere/free/screenrecorder${version}_free.exe`,
	]),
	'EaseUS.TodoBackup': nextVersion('EaseUS.TodoBackup', (version) => [
		`https://d1.easeus.com/tb/free/TodoBackup${version}_free.exe`,
	]),
	'EaseUS.TodoPCTrans': nextVersion('EaseUS.TodoPCTrans', (version) => [
		`https://d1.easeus.com/pctrans/free/pct${version}_free.exe`,
	]),
};
