// const cron = require('node-cron');
// const Round = require('../models/Round');
// const Candidate = require('../models/Candidate')
// const Record = require('../models/Record');
// const Hiring = require('../models/Hiring');

// async function findEvents() {
//     const now = new Date();
//     const tolerance = 24 * 60 * 60 * 1000;
//     const lowerBound = new Date(now.getTime() - tolerance);

//     const roundsStart = await Round.find({ startedAt: { $gte: lowerBound, $lte: now } })
//     for (const round of roundsStart) {
//         console.log(`Starting test for round ${round._id}`);
//         await startTest(round);
//     }

//     const endRounds = await Round.find({ endAt: { $gte: lowerBound, $lte: now } })
//     for (const round of endRounds) {
//         console.log(`Ending test for round ${round._id}`);
//         await endTest(round);
//     }

//     const rounds = await Round.find({ resultTime: { $gte: lowerBound, $lte: now } })
//     for (const round of rounds) {
//         console.log(`Running selection for round ${round._id}`);
//         await makeSelection(round);
//     }

//     const hirings = await Hiring.find({ startDate: { $gte: lowerBound, $lte: upperBound } })
//     for (const hiring of hirings) {
//         console.log(`Running selection for round ${hiring._id}`);
//         await screeningSelection(hiring);
//     }
// }


// async function startTest(round) {
//     try {
//         const records = await Record.find({ roundId: round._id })
//         for (const rec of records) {
//             rec.status = "ONGOING"
//             await rec.save()
//         }
//     } catch (error) {
//         console.log(error)
//         return
//     }
// }

// async function endTest(round) {
//     try {
//         const records = await Record.find({ roundId: round._id })
//         for (const rec of records) {
//             rec.status = "COMPLETED"
//             await rec.save()
//         }
//     } catch (error) {
//         console.log(error)
//         return
//     }
// }

// async function screeningSelection(hiring) {
//     try {

//         const records = await Record.find({ hiringId: hiring._id, roundType: "SCREENING" }).sort({ score: -1 });
//         if (!records.length) {
//             return;
//         }

//         const selectedRecords = records.slice(0, hiring.openings * 20);
//         const nextRound = await Round.findOne({ hiringId: hiring._id, roundNumber: 1 })

//         for (let rec of records) {

//             const isSelected = selectedRecords.some(sel => sel._id.equals(rec._id));
//             const candidate = await Candidate.findById(rec.candidateId);

//             if (!candidate) {
//                 continue;
//             }

//             if (isSelected) {
//                 rec.result = "ACCEPTED"
//                 await Record.create({ candidateId: candidate._id, hiringId: rec.hiringId, roundId: nextRound._id, roundType: nextRound.roundType })
//                 // }
//             } else {
//                 rec.result = "REJECTED"
//             }
//             rec.status = "COMPLETED"
//             await rec.save();
//         }

//     } catch (error) {
//         console.log(error);
//         return
//     }
// }

// async function makeSelection(currentRound) {
//     try {
//         const outCount = currentRound.outCount;

//         const records = await Record.find({ roundId: currentRound._id }).sort({ score: -1 });
//         if (!records.length) {
//             return;
//         }
//         const selectedRecords = records.slice(0, outCount);

//         const nextRound = await Round.findOne({ hiringId: currentRound.hiringId, roundNumber: currentRound.roundNumber + 1 })

//         let completion = true;
//         if (!nextRound) {
//             completion = false;
//         }

//         // let counter = 0;
//         for (let rec of records) {

//             const isSelected = selectedRecords.some(sel => sel._id.equals(rec._id));
//             const candidate = await Candidate.findById(rec.candidateId);

//             if (!candidate) {
//                 continue;
//             }

//             if (isSelected) {
//                 rec.result = "ACCEPTED"
//                 if (completion) {
//                     await Record.create({ candidateId: candidate._id, hiringId: rec.hiringId, roundId: nextRound._id, roundType: nextRound.roundType })
//                 }
//             } else {
//                 rec.result = "REJECTED"
//             }
//             rec.status = "COMPLETED"
//             await rec.save();
//         }
//         return;
//     } catch (error) {
//         console.error(error);
//         return;
//     }
// }
// function startScheduler() {
//     cron.schedule('0 12 * * *', () => {
//         console.log("running")
//         findEvents()
//     });
//     console.log("Scheduler started");
// }

// module.exports = { startScheduler };
