import { test, expect } from '@playwright/test';
import AccidentsRegisteration from '../Office_Tests/AccidentRegisteration.json';
import ResolutionandClosure from '../Office_Tests/ResolutionClosure.json';
// import { LoginPage } from '../../../EntityModel/Common/Login';
// require("../../../FrameWork/Common/POManager");

const navigation = ['IMS', 'Nefab', 'Accident and Injuries']

// var Loginpage = new LoginPage();
var Employee1 = { "TenancyName": "Effivity_praveen_int", "Password": "Pittu@15", "UserName": "Admin", "FullName": "Praveen Pittu (EFFI1000)" }
var Employee2 = { "TenancyName": "Effivity_praveen_int", "Password": "Abc@123", "UserName": "Santhosh123", "FullName": "Santhosh123 123 (Effi1044)" }

test('Accident and Injuries', async () => {

    const AccidentRegisteration = AccidentsRegisteration[0]
    const ResolutionAndClosure = ResolutionandClosure[0]

    AccidentRegisteration.CompanyHSManager = AccidentRegisteration.Initiator = AccidentRegisteration.LocalHSMgr = ResolutionAndClosure.Approver = ResolutionAndClosure.Correctiveassignee = ResolutionAndClosure.Containmentassignee = ResolutionAndClosure.PreventiveAssignee = Employee1.FullName
    ResolutionAndClosure.Containmentdate = ResolutionAndClosure.Correctivedate = ResolutionAndClosure.PreventiveDate = ResolutionAndClosure.Date = ResolutionAndClosure.Dateofdeath = setDateTime('date', 0)

    AccidentRegisteration.Datetimeofaccident = setDateTime('dateTime', -1)
    ResolutionAndClosure.Startdatejobrestriction = ResolutionAndClosure.Startdatelostdays = ResolutionAndClosure.Startdatejobtransfer = setDateTime('date', 1)

    ResolutionAndClosure.Enddatejobrestriction = ResolutionAndClosure.Enddatelostdays = ResolutionAndClosure.Enddatejobtransfer = setDateTime('date', 1)

    //!Domain & Login
    await page.getByRole('textbox', { name: 'Domain name *' }).fill('effivity_praveen_int');
    await page.getByRole('button', { name: ' Submit' }).click();
    await page.getByRole('textbox', { name: 'User name or email *' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password *' }).fill('Pittu@15');
    // await Loginpage.LoginWithAPI(Employee1)

    //!Navigation
    await Navigation(navigation)

    // Scenario 1
    console.log('Scenario 1 started')

    AccidentRegisteration.Kindofeventsufferedbytheemployee = 'Illness'
    ResolutionAndClosure.Incidenttype = 'Fatality'
    ResolutionAndClosure.Didinjuryoccurwhileusingmechanicalequipment = ResolutionAndClosure.Wastheaccidentwitnessed = ResolutionAndClosure.FirstAidadministered = ResolutionAndClosure.Employeetreatedinmedicalfacility = ResolutionAndClosure.Jobrestriction = ResolutionAndClosure.Workdayslost =
        ResolutionAndClosure.Jobtransfer = 'No'

    await AccidentandInjuries(AccidentRegisteration)
    await ViewAccidentandInjuries(AccidentRegisteration)
    await page.locator('#backbutton').nth(1).click()
    await Resolutionandclosure(ResolutionAndClosure)
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 1')


    // Scenario 2
    console.log('Scenario 2 started')
    await AccidentandInjuries(AccidentRegisteration)
    await ViewAccidentandInjuries(AccidentRegisteration)
    await page.locator('#backbutton').nth(1).click()
    ResolutionAndClosure.ApprovalStatus = "Approved and Closed"
    await Resolutionandclosure(ResolutionAndClosure)
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 2')

    // Scenario 3

    console.log('Scenario 3 started')
    AccidentRegisteration.CompanyHSManager = Employee1.FullName
    await IndexViews(ResolutionAndClosure)
    ResolutionAndClosure.ApprovalStatus = "Aborted"
    await ReOpen(AccidentRegisteration, ResolutionAndClosure, 'Reopen - Accident and Injuries')
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 3')

    // Scenario 4

    console.log('Scenario 4 started')
    await IndexViews(ResolutionAndClosure)
    ResolutionAndClosure.ApprovalStatus = "Approved and Closed"
    await ReOpen(AccidentRegisteration, ResolutionAndClosure, 'Reopen - Accident and Injuries')
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 4')

    // Scenario 5

    console.log('Scenario 5 started')
    await IndexViews(ResolutionAndClosure)
    ResolutionAndClosure.ApprovalStatus = "Aborted"
    await ReOpen(AccidentRegisteration, ResolutionAndClosure, 'Reopen/ Edit - Accident and Injuries')
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 5')


    // Scenario 6

    console.log('Scenario 6 started')
    await IndexViews(ResolutionAndClosure)
    ResolutionAndClosure.ApprovalStatus = "Approved and Closed"
    await ReOpen(AccidentRegisteration, ResolutionAndClosure, 'Reopen/ Edit - Accident and Injuries')
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    console.log('Accident and Injuries - Scenario 6')


    // Scenario 7

    console.log('Scenario 7 started')
    await AccidentandInjuries(AccidentRegisteration)
    await ActionButtons('Update Accident Assigned to')
    await UpdateAccidentAssignedto(AccidentRegisteration)
    await Loginpage.ApiLogout()
    await Loginpage.LoginWithAPI(Employee2)
    ResolutionAndClosure.Approver = Employee2.FullName
    await Resolutionandclosure(ResolutionAndClosure)
    AccidentRegisteration.CompanyHSManager = Employee2.FullName
    await ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure)
    await Status(ResolutionAndClosure)
    await Loginpage.ApiLogout()
    await Loginpage.LoginWithAPI(Employee1)
    await Navigation(navigation)
    console.log('Accident and Injuries - Scenario 7')


    async function UpdateAccidentAssignedto(data) {
        await expect.soft((await page.locator('#Title').textContent()).trim()).toBe(data.Title)
        await expect.soft((await page.locator('#CompanyName').nth(0).textContent()).trim()).toBe(data.CompanyName)
        await expect.soft((await page.locator('#Company-HSManager').nth(0).textContent()).trim()).toBe(data.CompanyHSManager)
        await expect.soft((await page.locator('#Initiator').nth(0).textContent()).trim()).toBe(data.Initiator)
        await expect.soft((await page.locator('#PhysicalLocation').nth(0).textContent()).trim()).toBe(data.PhysicalLocation)
        await expect.soft((await page.locator('#LocalHSMgr').nth(0).textContent()).trim()).toBe(data.LocalHSMgr)
        AccidentRegisteration.AccidentId = "AIN-" + data.Companycode + "-" + await ExtractAccidentID()
        await expect.soft((await page.locator('#AccidentId').textContent()).trim()).toBe(data.AccidentId)
        await expect.soft((await page.locator('#EmployeeName').nth(0).textContent()).trim()).toBe(data.EmployeeName)
        await expect.soft((await page.locator('#EmployeeEMail').textContent()).trim()).toBe(data.EmployeeEMail)
        await expect.soft((await page.locator('#Phonenumberofpersoncompletingtheform').nth(0).textContent()).trim()).toBe(data.Phonenumberofpersoncompletingtheform)
        await expect.soft((await page.locator('#ReportingUnitName').nth(0).textContent()).trim()).toBe(data.CompanyName)
        await expect.soft((await page.locator('#RepUnitId').nth(0).textContent()).trim()).toBe(data.Companycode)
        await expect.soft((await page.locator('#Companycode').nth(0).textContent()).trim()).toBe(data.Companycode)
        await expect.soft((await page.locator('#Region').nth(0).textContent()).trim()).toBe(data.Region)
        await expect.soft((await page.locator('#Firstname').nth(0).textContent()).trim()).toBe(data.Firstname)
        await expect.soft((await page.locator('#Lastname').nth(0).textContent()).trim()).toBe(data.Lastname)
        await expect.soft((await page.locator('#Employeephonenumber').nth(0).textContent()).trim()).toBe(data.Employeephonenumber)
        await expect.soft((await page.locator('#EmployeeId').nth(0).textContent()).trim()).toBe(data.EmployeeId)
        await expect.soft((await page.locator('#AccInjuryDatetimeofaccident').inputValue()).trim()).toBe(data.Datetimeofaccident)
        await expect.soft((await page.locator('#Whatwastheemployeedoing').nth(0).textContent()).trim()).toBe(data.Whatwastheemployeedoing)
        await expect.soft((await page.locator('#ObjectSubstance').nth(0).textContent()).trim()).toBe(data.ObjectSubstance)
        await expect.soft((await page.locator('#Wheredidtheincidenthappen').nth(0).textContent()).trim()).toBe(data.Wheredidtheincidenthappen)
        await expect.soft((await page.locator('#AccInjuryDatewhenreported').inputValue()).trim()).toBe(data.Datewhenreported)
        await expect.soft((await page.locator('#Describeindetailwhathappened').nth(0).textContent()).trim()).toBe(data.Describeindetailwhathappened)
        await expect.soft(await page.locator('[id="Kindofeventsufferedbytheemployee' + data.Kindofeventsufferedbytheemployee + '"]')).toBeChecked()
        if (data.Kindofeventsufferedbytheemployee === 'Injury') {
            await expect.soft((await page.locator('#Injurytype').first().textContent()).trim()).toBe(data.Injurytype);
        } else if (data.Kindofeventsufferedbytheemployee === 'Illness') {
            await expect.soft((await page.locator('#Illnesstype').first().textContent()).trim()).toBe(data.Illnesstype);
        }
        await expect.soft((await page.locator('#Possiblecause').nth(0).textContent()).trim()).toBe(data.Possiblecause)
        await expect.soft((await page.locator('#Actionproposal').nth(0).textContent()).trim()).toBe(data.Actionproposal)
        await expect.soft((await page.locator('#Partofbodyaffected').nth(0).textContent()).trim()).toBe(data.Partofbodyaffected)
        await expect.soft((await page.locator('#FileDownloadLinkAttachments0').first().innerText()).trim()).toBe(data.Attachments.split('/').pop());
        await page.locator('#Company-HSManager').last().click();
        await page.click('//*[@id="Company-HSManager"]//*[@role="option"]//span[text()="' + Employee2.FullName + '"]')
        await page.locator('#Remarks').fill('this is remarks')
        await page.locator('#savebutton').click()
        var SwAlert = await page.locator('.swal2-popup');
        await expect.soft(SwAlert).toContainText('Completed', { timeout: 30000 });
    }

    async function ReOpen(AccidentRegisteration, ResolutionAndClosure, ViewType) {
        await ActionButtons(ViewType)
        await expect.soft((await page.locator('#Title').inputValue()).trim()).toBe(AccidentRegisteration.Title)
        await expect.soft((await page.locator('#CompanyName').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.CompanyName)
        await expect.soft((await page.locator('#Company-HSManager').textContent()).trim()).toBe(AccidentRegisteration.CompanyHSManager)
        await expect.soft((await page.locator('#Initiator').textContent()).trim()).toBe(AccidentRegisteration.Initiator)
        await expect.soft((await page.locator('#LocalHSMgr').nth(0).textContent()).trim()).toBe(AccidentRegisteration.LocalHSMgr)
        await expect.soft((await page.locator('#PhysicalLocation').textContent()).replace(/All sites/g, '').replace(/×/g, '').trim()).toBe(AccidentRegisteration.PhysicalLocation)
        await expect.soft((await page.locator('#AccidentId').textContent()).trim()).toBe(AccidentRegisteration.AccidentId)
        await expect.soft((await page.locator('#EmployeeName').inputValue()).trim()).toBe(AccidentRegisteration.EmployeeName)
        await expect.soft((await page.locator('#ReportingUnitName').textContent()).trim()).toBe(AccidentRegisteration.CompanyName)
        await expect.soft((await page.locator('#RepUnitId').textContent()).trim()).toBe(AccidentRegisteration.Companycode)
        await expect.soft((await page.locator('#Companycode').textContent()).trim()).toBe(AccidentRegisteration.Companycode)
        await expect.soft((await page.locator('#EmployeeEMail').inputValue()).trim()).toBe(AccidentRegisteration.EmployeeEMail)
        await expect.soft((await page.locator('#Phonenumberofpersoncompletingtheform').inputValue()).trim()).toBe(AccidentRegisteration.Phonenumberofpersoncompletingtheform)
        await expect.soft((await page.locator('#Region').textContent()).trim()).toBe(AccidentRegisteration.Region)
        await expect.soft((await page.locator('#Firstname').inputValue()).trim()).toBe(AccidentRegisteration.Firstname)
        await expect.soft((await page.locator('#Lastname').inputValue()).trim()).toBe(AccidentRegisteration.Lastname)
        await expect.soft((await page.locator('#Employeephonenumber').inputValue()).trim()).toBe(AccidentRegisteration.Employeephonenumber)
        await expect.soft((await page.locator('#EmployeeId').inputValue()).trim()).toBe(AccidentRegisteration.EmployeeId)
        
        await expect.soft((await page.locator('#AccInjuryDatetimeofaccident').inputValue()).trim()).toBe(AccidentRegisteration.Datetimeofaccident)
        await expect.soft((await page.locator('#Whatwastheemployeedoing').inputValue()).trim()).toBe(AccidentRegisteration.Whatwastheemployeedoing)
        await expect.soft((await page.locator('#ObjectSubstance').inputValue()).trim()).toBe(AccidentRegisteration.ObjectSubstance)
        await expect.soft((await page.locator('#Wheredidtheincidenthappen').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.Wheredidtheincidenthappen)
        await expect.soft((await page.locator('#AccInjuryDatewhenreported').inputValue()).trim()).toBe(AccidentRegisteration.Datewhenreported)
        await expect.soft((await page.locator('#Describeindetailwhathappened').inputValue()).trim()).toBe(AccidentRegisteration.Describeindetailwhathappened)
        await expect.soft(page.locator('#Kindofeventsufferedbytheemployee' + AccidentRegisteration.Kindofeventsufferedbytheemployee + '')).toBeChecked()
        if (AccidentRegisteration.Kindofeventsufferedbytheemployee === 'Injury') {
            await expect.soft((await page.locator('#Injurytype').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.Injurytype)
        } else if (AccidentRegisteration.Kindofeventsufferedbytheemployee === 'Illness') {
            await expect.soft((await page.locator('#Illnesstype').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.Illnesstype)
        }
        await expect.soft((await page.locator('#Possiblecause').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.Possiblecause)
        await expect.soft((await page.locator('#Actionproposal').inputValue()).trim()).toBe(AccidentRegisteration.Actionproposal)
        await expect.soft((await page.locator('#Partofbodyaffected').textContent()).replace(/×/g, '').trim()).toBe(AccidentRegisteration.Partofbodyaffected)
        await expect.soft(await page.locator('[id="Istheaccidentvictimatemporaryworker'+ResolutionAndClosure.Istheaccidentvictimatemporaryworker+'"]')).toBeChecked()
        if(ResolutionAndClosure.Istheaccidentvictimatemporaryworker === 'Yes'){
            await expect.soft((await page.locator('#TemporaryworkerIDoptional').inputValue()).trim()).toBe(ResolutionAndClosure.TemporaryworkerIDoptional)
        }
        await expect.soft((await page.locator('#AccInjuryActionsDateofbirth').inputValue()).trim()).toBe(ResolutionAndClosure.Dateofbirth)
        await expect.soft((await page.locator('#AccInjuryActionsDateofhire').inputValue()).trim()).toBe(ResolutionAndClosure.Dateofhire)
        await expect.soft((await page.locator('#AccInjuryActionsTimeemployeestartedtowork').inputValue()).trim()).toBe(ResolutionAndClosure.Timeemployeestartedtowork)
        await expect.soft(page.locator('#Gender' + ResolutionAndClosure.Gender + '')).toBeChecked()
        await expect.soft((await page.locator('#Rootcauseanalysis').inputValue()).trim()).toBe(ResolutionAndClosure.Rootcauseanalysis)
        await expect.soft((await page.locator('#Unsafeconditions').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Unsafeconditions)
        await expect.soft((await page.locator('#Unsafeacts').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Unsafeacts)
        await expect.soft((await page.locator('#Wastheaccidentwitnessed').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Wastheaccidentwitnessed)
        if (ResolutionAndClosure.Wastheaccidentwitnessed === 'Yes') {
            await expect.soft((await page.locator('#Witnessedbywhenapplicable').inputValue()).trim()).toBe(ResolutionAndClosure.Witnessedbywhenapplicable)
            await expect.soft((await page.locator('#Briefaccidentdescriptionbywitness').inputValue()).trim()).toBe(ResolutionAndClosure.Briefaccidentdescriptionbywitness)
        }
        await expect.soft(page.locator('[id="Didinjuryoccurwhileusingmechanicalequipment' + ResolutionAndClosure.Didinjuryoccurwhileusingmechanicalequipment + '"]')).toBeChecked()
        if (ResolutionAndClosure.Didinjuryoccurwhileusingmechanicalequipment === "Yes") {
            await expect.soft((await page.locator('#Equipmenttype').inputValue()).trim()).toBe(ResolutionAndClosure.Equipmenttype)
            await expect.soft((await page.locator('#Manufacturer').inputValue()).trim()).toBe(ResolutionAndClosure.Manufacturer)
            await expect.soft((await page.locator('#MachineIDnumber').inputValue()).trim()).toBe(ResolutionAndClosure.MachineIDnumber)
        }
        await expect.soft((await page.locator('#Specificsideofthebody').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Specificsideofthebody)
        await expect.soft((await page.locator('#FirstAidadministered').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.FirstAidadministered)
        if (ResolutionAndClosure.FirstAidadministered === 'Yes') {
            await expect.soft((await page.locator('#FirstAiddescription').inputValue()).trim()).toBe(ResolutionAndClosure.FirstAiddescription)
        }
        
        await page.locator('//h3[text()="Employee treatment at external facilities (optional)"]').click()
        await expect.soft((await page.locator('#Employeetreatedinemergencyroom').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Employeetreatedinemergencyroom)
        await expect.soft((await page.locator('#Employeetreatedinmedicalfacility').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Employeetreatedinmedicalfacility)
        if (ResolutionAndClosure.Employeetreatedinmedicalfacility === "Yes") {
            await expect.soft((await page.locator('#Nameofphysician').inputValue()).trim()).toBe(ResolutionAndClosure.Nameofphysician)
            await expect.soft((await page.locator('#Nameofmedicalfacility').inputValue()).trim()).toBe(ResolutionAndClosure.Nameofmedicalfacility)
            await expect.soft((await page.locator('#Addressofthefacility').inputValue()).trim()).toBe(ResolutionAndClosure.Addressofthefacility)
        }
        await expect.soft((await page.locator('#EmployeehospitalizedasinPatient').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.EmployeehospitalizedasinPatient)
        await expect.soft((await page.locator('#ContainmentAction').inputValue()).trim()).toBe(ResolutionAndClosure.ContainmentAction)
        await expect.soft((await page.locator('#Containmentassignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Containmentassignee)
        await expect.soft((await page.locator('#AccInjuryActionsContainmentdateContainmentActions30').inputValue()).trim()).toBe(ResolutionAndClosure.Containmentdate)
        await expect.soft((await page.locator('#Actionstatus').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus)
        await expect.soft((await page.locator('#CorrectiveAction').inputValue()).trim()).toBe(ResolutionAndClosure.CorrectiveAction)
        await expect.soft((await page.locator('#Correctiveassignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Correctiveassignee)
        await expect.soft((await page.locator('#AccInjuryActionsCorrectivedateCorrectiveActions0').inputValue()).trim()).toBe(ResolutionAndClosure.Correctivedate)
        await expect.soft((await page.locator('#Actionstatus2').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus2)
        await expect.soft((await page.locator('#PreventiveAction').inputValue()).trim()).toBe(ResolutionAndClosure.PreventiveAction)
        await expect.soft((await page.locator('#PreventiveAssignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.PreventiveAssignee)
        await expect.soft((await page.locator('#AccInjuryActionsPreventiveDatePreventiveActions20').inputValue()).trim()).toBe(ResolutionAndClosure.PreventiveDate)
        await expect.soft((await page.locator('#Actionstatus3').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus3)
        await expect.soft((await page.locator('#TreatmentandfollowUp').inputValue()).trim()).toBe(ResolutionAndClosure.TreatmentandfollowUp)
        await expect.soft((await page.locator('#Actionsverification').inputValue()).trim()).toBe(ResolutionAndClosure.Actionsverification)
        await expect.soft(page.locator('#RecordableAI' + ResolutionAndClosure.RecordableAI + '')).toBeChecked()
        await expect.soft(page.locator('[id="Incidenttype' + ResolutionAndClosure.Incidenttype + '"]')).toBeChecked()
        await expect.soft(page.locator('[id="Jobrestriction' + ResolutionAndClosure.Jobrestriction + '"]')).toBeChecked()
        if (ResolutionAndClosure.Jobrestriction === "Yes") {
            await expect.soft((await page.locator('#AccInjuryActionsStartdatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobrestriction)
            await expect.soft((await page.locator('#AccInjuryActionsEnddatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Enddatejobrestriction)
            await expect.soft((await page.locator('#Totalrestrictiondays').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatejobrestriction, ResolutionAndClosure.Enddatejobrestriction))
        }
        await expect.soft(page.locator('[id="Workdayslost' + ResolutionAndClosure.Workdayslost + '"]')).toBeChecked()
        if (ResolutionAndClosure.Workdayslost === "Yes") {
            await expect.soft((await page.locator('#AccInjuryActionsStartdatelostdays').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatelostdays)
            await expect.soft((await page.locator('#AccInjuryActionsEnddatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Enddatelostdays)
            await expect.soft((await page.locator('#Totaldayslost').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatelostdays, ResolutionAndClosure.Enddatelostdays))
        }
        await expect.soft(page.locator('[id="Jobtransfer' + ResolutionAndClosure.Jobtransfer + '"]')).toBeChecked()
        if (ResolutionAndClosure.Jobtransfer === "Yes") {
            await expect.soft((await page.locator('#AccInjuryActionsStartdatejobtransfer').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobtransfer)
            await expect.soft((await page.locator('#AccInjuryActionsEnddatejobtransfer').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobtransfer)
            await expect.soft((await page.locator('#Totaltransferdays').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatejobtransfer, ResolutionAndClosure.Startdatejobtransfer))
        } await expect.soft((await page.locator('#Approver').textContent()).trim()).toBe(ResolutionAndClosure.Approver)
        await expect.soft((await page.locator('#AFNDate').inputValue()).trim()).toBe(ResolutionAndClosure.Date)
        await page.locator('[id="ApprovalStatus' + ResolutionAndClosure.ApprovalStatus + '"]').click()
        await page.locator('#Comments').fill(ResolutionAndClosure.Comments)
        await page.locator('#savebutton').click()
    }


    async function ViewResolutionandClosure(AccidentRegisteration, ResolutionAndClosure) {
        if (ResolutionAndClosure.ApprovalStatus === "Aborted") {
            await IndexViews(ResolutionAndClosure)
        }
        else {
            await ResetSettings()
        }
        await ViewAccidentandInjuries(AccidentRegisteration)
        await expect.soft(page.locator('input[datainfo="Istheaccidentvictimatemporaryworker' + ResolutionAndClosure.Istheaccidentvictimatemporaryworker + '"]')).toBeChecked()
        await expect.soft((await page.locator('#AccInjuryActionsDateofbirth').nth(1).inputValue()).trim()).toBe(ResolutionAndClosure.Dateofbirth)
        await expect.soft((await page.locator('#AccInjuryActionsDateofhire').nth(1).inputValue()).trim()).toBe(ResolutionAndClosure.Dateofhire)
        await expect.soft((await page.locator('#AccInjuryActionsTimeemployeestartedtowork').nth(1).inputValue()).trim()).toBe(ResolutionAndClosure.Timeemployeestartedtowork)
        await expect.soft(page.locator('[id="Gender' + ResolutionAndClosure.Gender + '"]')).toBeChecked()
        await expect.soft((await page.locator('#TemporaryworkerIDoptional').textContent()).trim()).toBe(ResolutionAndClosure.TemporaryworkerIDoptional)
        await expect.soft((await page.locator('#Rootcauseanalysis').textContent()).trim()).toBe(ResolutionAndClosure.Rootcauseanalysis)
        await expect.soft((await page.locator('#Unsafeconditions').textContent()).replace(/^×\s*/, '').trim()).toBe(ResolutionAndClosure.Unsafeconditions)
        await expect.soft((await page.locator('#Unsafeacts').textContent()).replace(/^×\s*/, '').trim()).toBe(ResolutionAndClosure.Unsafeacts)
        await expect.soft(page.locator('[id="Didinjuryoccurwhileusingmechanicalequipment' + ResolutionAndClosure.Didinjuryoccurwhileusingmechanicalequipment + '"]')).toBeChecked()
        await expect.soft((await page.locator('#Wastheaccidentwitnessed').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Wastheaccidentwitnessed)
        if (ResolutionAndClosure.Wastheaccidentwitnessed === 'Yes') {
            await expect.soft((await page.locator('#Witnessedbywhenapplicable').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Witnessedbywhenapplicable)
            await expect.soft((await page.locator('#Briefaccidentdescriptionbywitness').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Briefaccidentdescriptionbywitness)
        }
        await expect.soft((await page.locator('#Specificsideofthebody').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Specificsideofthebody)
        await expect.soft((await page.locator('#FirstAidadministered').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.FirstAidadministered)
        if (ResolutionAndClosure.FirstAidadministered === 'Yes') {
            await expect.soft((await page.locator('#FirstAiddescription').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.FirstAiddescription)
        }
        if (ResolutionAndClosure.Didinjuryoccurwhileusingmechanicalequipment === "Yes") {
            await expect.soft((await page.locator('#Equipmenttype').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Equipmenttype)
            await expect.soft((await page.locator('#Manufacturer').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Manufacturer)
            await expect.soft((await page.locator('#MachineIDnumber').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.MachineIDnumber)
        } await
            await page.locator('//h3[text()="Employee treatment at external facilities (optional)"]').nth(0).click()
        await expect.soft((await page.locator('#Employeetreatedinemergencyroom').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Employeetreatedinemergencyroom)
        await expect.soft((await page.locator('#Employeetreatedinmedicalfacility').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Employeetreatedinmedicalfacility)
        if (ResolutionAndClosure.Employeetreatedinmedicalfacility === "Yes") {
            await expect.soft((await page.locator('#Nameofphysician').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Nameofphysician)
            await expect.soft((await page.locator('#Nameofmedicalfacility').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Nameofmedicalfacility)
            await expect.soft((await page.locator('#Addressofthefacility').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Addressofthefacility)
        }
        await expect.soft((await page.locator('#ContainmentAction').textContent()).trim()).toBe(ResolutionAndClosure.ContainmentAction)
        await expect.soft((await page.locator('#Containmentassignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Containmentassignee)
        await expect.soft((await page.locator('#AccInjuryActionsContainmentdateContainmentActions30').last().inputValue()).trim()).toBe(ResolutionAndClosure.Containmentdate)
        await expect.soft((await page.locator('#Actionstatus').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus)
        await expect.soft((await page.locator('#CorrectiveAction').textContent()).trim()).toBe(ResolutionAndClosure.CorrectiveAction)
        await expect.soft((await page.locator('#Correctiveassignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Correctiveassignee)
        await expect.soft((await page.locator('#AccInjuryActionsCorrectivedateCorrectiveActions0').last().inputValue()).trim()).toBe(ResolutionAndClosure.Correctivedate)
        await expect.soft((await page.locator('#Actionstatus2').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus2)
        await expect.soft((await await page.locator('#PreventiveAction').textContent()).trim()).toBe(ResolutionAndClosure.PreventiveAction)
        await expect.soft((await await page.locator('#PreventiveAssignee').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.PreventiveAssignee)
        await expect.soft((await await page.locator('#AccInjuryActionsPreventiveDatePreventiveActions20').last().inputValue()).trim()).toBe(ResolutionAndClosure.PreventiveDate)
        await expect.soft((await await page.locator('#Actionstatus3').textContent()).replace(/×/g, '').trim()).toBe(ResolutionAndClosure.Actionstatus3)
        await expect.soft((await await page.locator('#TreatmentandfollowUp').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.TreatmentandfollowUp)
        await expect.soft((await await page.locator('#Actionsverification').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Actionsverification)
        await expect.soft(await await page.locator('[id="RecordableAI' + ResolutionAndClosure.RecordableAI + '"]')).toBeChecked()
        await expect.soft(await await page.locator('[id="Incidenttype' + ResolutionAndClosure.Incidenttype + '"]')).toBeChecked()
        if (ResolutionAndClosure.Incidenttype === "Fatality") {
            await expect.soft((await await page.locator('#AccInjuryActionsDateofdeath').last().inputValue()).trim()).toBe(ResolutionAndClosure.Dateofdeath)
        }
        await expect.soft(page.locator('[id="Jobrestriction' + ResolutionAndClosure.Jobrestriction + '"]')).toBeChecked()
        if (ResolutionAndClosure.Jobrestriction === "Yes") {
            await expect.soft((await await page.locator('#AccInjuryActionsStartdatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobrestriction)
            await expect.soft((await await page.locator('#AccInjuryActionsEnddatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Enddatejobrestriction)
            await expect.soft((await await page.locator('#Totalrestrictiondays').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatejobrestriction, ResolutionAndClosure.Enddatejobrestriction))
        }
        await expect.soft(page.locator('[id="Workdayslost' + ResolutionAndClosure.Workdayslost + '"]')).toBeChecked()
        if (ResolutionAndClosure.Workdayslost === "Yes") {
            await expect.soft((await await page.locator('#AccInjuryActionsStartdatelostdays').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatelostdays)
            await expect.soft((await await page.locator('#AccInjuryActionsEnddatejobrestriction').last().inputValue()).trim()).toBe(ResolutionAndClosure.Enddatelostdays)
            await expect.soft((await await page.locator('#Totaldayslost').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatelostdays, ResolutionAndClosure.Enddatelostdays))
        }
        await expect.soft(page.locator('[id="Jobtransfer' + ResolutionAndClosure.Jobtransfer + '"]')).toBeChecked()
        if (ResolutionAndClosure.Jobtransfer === "Yes") {
            await expect.soft((await await page.locator('#AccInjuryActionsStartdatejobtransfer').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobtransfer)
            await expect.soft((await await page.locator('#AccInjuryActionsEnddatejobtransfer').last().inputValue()).trim()).toBe(ResolutionAndClosure.Startdatejobtransfer)
            await expect.soft((await await page.locator('#Totaltransferdays').inputValue()).trim()).toBe(await dateDifference(ResolutionAndClosure.Startdatejobtransfer, ResolutionAndClosure.Startdatejobtransfer))
        }
        await expect.soft((await await page.locator('#FileDownloadLinkAttachments0').last().innerText()).trim()).toBe(ResolutionAndClosure.Attachments.split('/').pop());
        await expect.soft(await await page.locator('[id="ApprovalStatus' + ResolutionAndClosure.ApprovalStatus + '"]')).toBeChecked()
        await expect.soft((await await page.locator('#Comments').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Comments)
        await expect.soft((await await page.locator('#Approver').nth(0).textContent()).trim()).toBe(ResolutionAndClosure.Approver)
        await expect.soft((await await page.locator('#AFNDate').last().inputValue()).trim()).toBe(ResolutionAndClosure.Date)
        await page.locator('#backbutton').nth(1).click()

    }
    async function Resolutionandclosure(data) {
        await CompleteFunction()
        await page.locator('#Istheaccidentvictimatemporaryworker' + data.Istheaccidentvictimatemporaryworker + '').click();
        await pickDate('input[datainfo="Dateofbirth"]', data.Dateofbirth)
        await pickDate('input[datainfo="Dateofhire"]', data.Dateofhire)
        await page.locator('#AccInjuryActionsTimeemployeestartedtowork').click();
        await page.locator('//*[@id="AccInjuryActionsTimeemployeestartedtowork_options"]//*[text()="' + data.Timeemployeestartedtowork + '"]').click()
        await page.locator('#Gender' + data.Gender + '').click();
        await page.locator('#TemporaryworkerIDoptional').fill(data.TemporaryworkerIDoptional)
        await page.locator('#Rootcauseanalysis').fill(data.Rootcauseanalysis)
        await page.locator('#Unsafeconditions').click();
        await page.click('//*[@id="Unsafeconditions"]//*[@role="option"]//span[text()="' + data.Unsafeconditions + '"]')
        await page.locator('#Unsafeacts').click();
        await page.click('//*[@id="Unsafeacts"]//*[@role="option"]//span[text()="' + data.Unsafeacts + '"]')
        await page.locator('#Didinjuryoccurwhileusingmechanicalequipment' + data.Didinjuryoccurwhileusingmechanicalequipment + '').click();
        if (data.Didinjuryoccurwhileusingmechanicalequipment === 'Yes') {
            await page.locator('#Equipmenttype').fill(data.Equipmenttype)
            await page.locator('#Manufacturer').fill(data.Manufacturer)
            await page.locator('#MachineIDnumber').fill(data.MachineIDnumber)
        }
        await page.locator('#Wastheaccidentwitnessed').click();
        await page.click('//*[@id="Wastheaccidentwitnessed"]//*[@role="option"]//span[text()="' + data.Wastheaccidentwitnessed + '"]')
        if (data.Wastheaccidentwitnessed === 'Yes') {
            await page.locator('#Witnessedbywhenapplicable').fill(data.Witnessedbywhenapplicable)
            await page.locator('#Briefaccidentdescriptionbywitness').fill(data.Briefaccidentdescriptionbywitness)
        }
        await page.locator('#Specificsideofthebody').click();
        await page.click('//*[@id="Specificsideofthebody"]//*[@role="option"]//span[text()="' + data.Specificsideofthebody + '"]')
        await page.locator('#FirstAidadministered').click();
        await page.click('//*[@id="FirstAidadministered"]//*[@role="option"]//span[text()="' + data.FirstAidadministered + '"]')
        if (data.FirstAidadministered === 'Yes') {
            await page.locator('#FirstAiddescription').fill(data.FirstAiddescription)
        }
        await page.locator('//h3[text()="Employee treatment at external facilities (optional)"]').nth(0).click()
        await page.locator('#Employeetreatedinemergencyroom').click();
        await page.click('//*[@id="Employeetreatedinemergencyroom"]//*[@role="option"]//span[text()="' + data.Employeetreatedinemergencyroom + '"]')
        await page.locator('#Employeetreatedinmedicalfacility').click();
        await page.click('//*[@id="Employeetreatedinmedicalfacility"]//*[@role="option"]//span[text()="' + data.Employeetreatedinmedicalfacility + '"]')
        if (data.Employeetreatedinmedicalfacility === 'Yes') {
            await page.locator('#Nameofphysician').fill(data.Nameofphysician)
            await page.locator('#Nameofmedicalfacility').fill(data.Nameofmedicalfacility)
            await page.locator('#Addressofthefacility').fill(data.Addressofthefacility)
        }
        await page.locator('#EmployeehospitalizedasinPatient').click();
        await page.click('//*[@id="EmployeehospitalizedasinPatient"]//*[@role="option"]//span[text()="' + data.EmployeehospitalizedasinPatient + '"]')
        await page.locator('#AddmoreContainmentActions3').click()
        await page.locator('#ContainmentAction').fill(data.ContainmentAction)
        await page.locator('#Containmentassignee').click();
        await page.click('//*[@id="Containmentassignee"]//*[@role="option"]//span[text()="' + data.Containmentassignee + '"]')
        await pickDate('input[datainfo="Containmentdate"]', data.Containmentdate)
        await page.locator('#Actionstatus').click();
        await page.click('//*[@id="Actionstatus"]//*[@role="option"]//span[text()="' + data.Actionstatus + '"]')
        await page.locator('#AddmoreCorrectiveActions').click()
        await page.locator('#CorrectiveAction').fill(data.CorrectiveAction)
        await page.locator('#Correctiveassignee').click();
        await page.click('//*[@id="Correctiveassignee"]//*[@role="option"]//span[text()="' + data.Correctiveassignee + '"]')
        await pickDate('input[datainfo="Correctivedate"]', data.Correctivedate)
        await page.locator('#Actionstatus2').click();
        await page.click('//*[@id="Actionstatus2"]//*[@role="option"]//span[text()="' + data.Actionstatus2 + '"]')
        await page.locator('#AddmorePreventiveActions2').click()
        await page.locator('#PreventiveAction').fill(data.PreventiveAction)
        await page.locator('#PreventiveAssignee').click();
        await page.click('//*[@id="PreventiveAssignee"]//*[@role="option"]//span[text()="' + data.PreventiveAssignee + '"]')
        await pickDate('input[datainfo="PreventiveDate"]', data.PreventiveDate)
        await page.locator('#Actionstatus3').click();
        await page.click('//*[@id="Actionstatus3"]//*[@role="option"]//span[text()="' + data.Actionstatus3 + '"]')

        await page.locator('#TreatmentandfollowUp').fill(data.TreatmentandfollowUp)
        await page.locator('#Actionsverification').fill(data.Actionsverification)
        await page.locator('#RecordableAI' + data.RecordableAI + '').click();
        await page.locator('[id="Incidenttype' + data.Incidenttype + '"]').click()
        if (data.Incidenttype === 'Fatality') {
            await pickDate('#AccInjuryActionsDateofdeath', data.Dateofdeath)
        }
        await page.locator('#Jobrestriction' + data.Jobrestriction + '').click();
        if (data.Jobrestriction === 'Yes') {
            await pickDate('input[datainfo="Startdatejobrestriction"]', data.Startdatejobrestriction)
            await pickDate('input[datainfo="Enddatejobrestriction"]', data.Enddatejobrestriction)
        }
        await page.locator('#Workdayslost' + data.Workdayslost + '').click();
        if (data.Workdayslost === 'Yes') {
            await pickDate('input[datainfo="Startdatelostdays"]', data.Startdatelostdays)
            await pickDate('input[datainfo="Enddatelostdays"]', data.Enddatelostdays)
        }
        await page.locator('#Jobtransfer' + data.Jobtransfer + '').click();
        if (data.Jobtransfer === 'Yes') {
            await pickDate('input[datainfo="Startdatejobtransfer"]', data.Startdatejobtransfer)
            await pickDate('input[datainfo="Enddatejobtransfer"]', data.Enddatejobtransfer)
        }
        await page.locator(' //*[@id="supportFilesAttachmentsAccInjuryActions0"]').setInputFiles(data.Attachments)
        await page.locator('#uploadAllAttachments').last().click()
        await expect.soft(page.locator('#uploadAllAttachments').last()).toBeDisabled()
        await page.locator('[id="ApprovalStatus' + data.ApprovalStatus + '"]').click()
        await page.locator('#Comments').fill(data.Comments)
        await page.locator('#savebutton').click()
    }

    async function ViewAccidentandInjuries(data) {
        await ActionButtons('View')
        await expect.soft((await await await page.locator('#Title').textContent()).trim()).toBe(data.Title)
        await expect.soft((await page.locator('#CompanyName').nth(0).textContent()).trim()).toBe(data.CompanyName)
        await expect.soft((await page.locator('#Company-HSManager').nth(0).textContent()).trim()).toBe(data.CompanyHSManager)
        await expect.soft((await page.locator('#Initiator').nth(0).textContent()).trim()).toBe(data.Initiator)
        await expect.soft((await page.locator('#PhysicalLocation').nth(0).textContent()).trim()).toBe(data.PhysicalLocation)
        await expect.soft((await page.locator('#LocalHSMgr').nth(0).textContent()).trim()).toBe(data.LocalHSMgr)
        await expect.soft((await page.locator('#ReportingUnitName').nth(0).textContent()).trim()).toBe(data.CompanyName)
     
        await expect.soft((await page.locator('#Companycode').nth(0).textContent()).trim()).toBe(data.Companycode)
        await expect.soft((await page.locator('#Region').nth(0).textContent()).trim()).toBe(data.Region)
        await expect.soft((await page.locator('#EmployeeName').nth(0).textContent()).trim()).toBe(data.EmployeeName)
        await expect.soft((await page.locator('#EmployeeEMail').textContent()).trim()).toBe(data.EmployeeEMail)
        await expect.soft((await page.locator('#Phonenumberofpersoncompletingtheform').nth(0).textContent()).trim()).toBe(data.Phonenumberofpersoncompletingtheform)
        AccidentRegisteration.AccidentId = "AIN-" + data.Companycode + "-" + await ExtractAccidentID()
        await expect.soft((await page.locator('#AccidentId').textContent()).trim()).toBe(data.AccidentId)
        await expect.soft((await page.locator('#Firstname').nth(0).textContent()).trim()).toBe(data.Firstname)
        await expect.soft((await page.locator('#Lastname').nth(0).textContent()).trim()).toBe(data.Lastname)
        await expect.soft((await page.locator('#Employeephonenumber').nth(0).textContent()).trim()).toBe(data.Employeephonenumber)
        await expect.soft((await page.locator('#EmployeeId').nth(0).textContent()).trim()).toBe(data.EmployeeId)
        await expect.soft((await page.locator('#AccInjuryDatetimeofaccident').nth(1).inputValue()).trim()).toBe(data.Datetimeofaccident)
        await expect.soft((await page.locator('#Whatwastheemployeedoing').nth(0).textContent()).trim()).toBe(data.Whatwastheemployeedoing)
        await expect.soft((await page.locator('#ObjectSubstance').nth(0).textContent()).trim()).toBe(data.ObjectSubstance)
        await expect.soft((await page.locator('#Wheredidtheincidenthappen').nth(0).textContent()).trim()).toBe(data.Wheredidtheincidenthappen)
        await expect.soft((await page.locator('#AccInjuryDatewhenreported').nth(1).inputValue()).trim()).toBe(data.Datewhenreported)
        await expect.soft((await page.locator('#Describeindetailwhathappened').nth(0).textContent()).trim()).toBe(data.Describeindetailwhathappened)
        await expect.soft(await page.locator('[id="Kindofeventsufferedbytheemployee' + data.Kindofeventsufferedbytheemployee + '"]')).toBeChecked()
        if (data.Kindofeventsufferedbytheemployee === 'Injury') {
            await expect.soft((await page.locator('#Injurytype').first().textContent()).trim()).toBe(data.Injurytype);
        } else if (data.Kindofeventsufferedbytheemployee === 'Illness') {
            await expect.soft((await page.locator('#Illnesstype').first().textContent()).trim()).toBe(data.Illnesstype);
        }
        await expect.soft((await page.locator('#Possiblecause').nth(0).textContent()).trim()).toBe(data.Possiblecause)
        await expect.soft((await page.locator('#Actionproposal').nth(0).textContent()).trim()).toBe(data.Actionproposal)
        await expect.soft((await page.locator('#Partofbodyaffected').nth(0).textContent()).trim()).toBe(data.Partofbodyaffected)
        await expect.soft((await page.locator('#FileDownloadLinkAttachments0').first().innerText()).trim()).toBe(data.Attachments.split('/').pop());
    }


    async function AccidentandInjuries(data) {
        await page.locator('#AddNew').click()
        await page.locator('#Title').fill(data.Title);//
        await page.locator('#CompanyName').click();//
        await page.click('//*[@id="CompanyName"]//*[@role="option"]//span[text()="' + data.CompanyName + '"]')
        await page.locator('#Company-HSManager').click();//
        await page.click('//*[@id="Company-HSManager"]//*[@role="option"]//span[text()="' + data.CompanyHSManager + '"]')
        await page.locator('#PhysicalLocation').click();//
        await page.click('//*[@id="PhysicalLocation"]//*[@role="option"]//span[text()="' + data.PhysicalLocation + '"]')
        await page.locator('#LocalHSMgr').click();//
        await page.click('//*[@id="LocalHSMgr"]//*[@role="option"]//span[text()="' + data.LocalHSMgr + '"]')
        await page.locator('#EmployeeName').fill(data.EmployeeName);
        await page.locator('#EmployeeEMail').fill(data.EmployeeEMail);
        await page.locator('#Phonenumberofpersoncompletingtheform').fill(data.Phonenumberofpersoncompletingtheform);
        await page.locator('#Firstname').fill(data.Firstname);
        await page.locator('#Lastname').fill(data.Lastname);
        await page.locator('#Employeephonenumber').fill(data.Employeephonenumber);
        await page.locator('#EmployeeId').fill(data.EmployeeId);
        await pickDateTime('input[datainfo="Datetimeofaccident"]', data.Datetimeofaccident)
        await page.waitForTimeout(1000)
        AccidentRegisteration.Datewhenreported = await page.locator('#AccInjuryDatewhenreported').inputValue()
        await page.locator('#Whatwastheemployeedoing').fill(data.Whatwastheemployeedoing)
        await page.locator('#ObjectSubstance').fill(data.ObjectSubstance);
        await page.locator('#Wheredidtheincidenthappen').click();
        await page.click('//*[@id="Wheredidtheincidenthappen"]//*[@role="option"]//span[text()="' + data.Wheredidtheincidenthappen + '"]')
        await page.locator('#Describeindetailwhathappened').fill(data.Describeindetailwhathappened);
        await page.locator('#Kindofeventsufferedbytheemployee' + data.Kindofeventsufferedbytheemployee + '').click();
        await page.locator('#Possiblecause').click();
        await page.click('//*[@id="Possiblecause"]//*[@role="option"]//span[text()="' + data.Possiblecause + '"]')
        await page.locator('#Actionproposal').fill(data.Actionproposal);
        const eventKey = data.Kindofeventsufferedbytheemployee
        await page.locator('#' + data.Kindofeventsufferedbytheemployee + 'type').click();
        await page.click(`//*[@id="${eventKey}type"]//*[@role="option"]//span[text()="${data[eventKey + 'type']}"]`);
        await page.locator('#Partofbodyaffected').click();
        await page.click('//*[@id="Partofbodyaffected"]//*[@role="option"]//span[text()="' + data.Partofbodyaffected + '"]')
        const fileInput = await page.$(' //*[@for="supportFilesAttachmentsAccInjury0"]')
        await fileInput.setInputFiles(data.Attachments)
        await page.click('#uploadAllAttachments')
        await expect.soft(page.locator('#uploadAllAttachments')).toBeDisabled()
        await page.locator('#savebutton').click();
        await page.locator('#Doitlater').click();
    }

    function setDateTime(component, days) {
        let date = new Date();
        date.setDate(date.getDate() + days);
        var [year, month, day, hours, minutes] = [date.getFullYear(), String((date.getMonth() + 1)).padStart(2, '0'), String(date.getDate()).padStart(2, '0'), String(date.getHours()).padStart(2, '0'), String((date.getMinutes())).padStart(2, '0')];
        if (component == "date") {
            var newData = `${year}-${month}-${day}`
            return newData
        }
        else if (component == "dateTime") {
            minutes = `${minutes}`
            if (!Number.isInteger(minutes / 5)) {
                var minute = Math.trunc(minutes / 5)
                minutes = String(minute * 5).padStart(2, '0')
            }
            var newData = `${year}-${month}-${day} ${hours}:${minutes}`
            return newData
        }
        else if (component == "month") {
            var newData = `${year + days}-${month}`
            return newData
        }
    }

    async function pickDate(inputSelector, dateStr) {
        const [year, month, dayRaw] = String(dateStr).split('-');
        const dayNumber = Number(dayRaw);
        const dayForClick = String(dayNumber);
        const dayPadded = dayNumber < 10 ? `0${dayNumber}` : String(dayNumber);
        const monthNamesFull = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const monthName = monthNamesFull[Number(month) - 1].slice(0, 3);
        const monthFull = monthNamesFull[Number(month) - 1];
        await page.locator(inputSelector).click();
        // while (!(await page.locator(`//span[text()="${year}"]`).isVisible())) {
        for (var zz = 0; zz < 2; zz++) {
            await page.locator('//div[contains(@class,"e-title")]').click();
        }
        await page.locator(`//span[text()="${year}"]`).click();
        await page.locator(`//span[text()="${monthName}"]`).click();
        await page.locator(
            `//span[contains(@class,"e-day") and contains(@title,"${monthFull}") and contains(@title,"${year}") and (text()="${dayForClick}" or text()="${dayPadded}")]`
        ).click();
    }
    async function pickDateTime(inputSelector, dateTimeStr) {
        if (!dateTimeStr) {
            throw new Error('pickDateTime: dateTimeStr is undefined or null');
        }
        if (dateTimeStr instanceof Date) {
            dateTimeStr = dateTimeStr.toLocaleString('en-GB');
        }
        if (typeof dateTimeStr === 'object') {
            dateTimeStr = `${dateTimeStr.date} ${dateTimeStr.time}`;
        }
        dateTimeStr = String(dateTimeStr).trim();
        const [datePart, timeStr] = dateTimeStr.split(' ');
        const [yyyy, mm, dd] = datePart.split(/[-/]/);
        const datestr = `${yyyy}-${mm}-${dd}`;
        await pickDate(inputSelector, datestr);
        await page.locator('.e-time-icon').nth(0).click();
        await page.locator(
            `//li[@role="option" and @data-value="${timeStr}"]`
        ).click();
    }

    async function CompleteFunction() {
        await page.click('#taskBar')
        await page.locator('#taskActionsMenu').nth(0).click()
        await page.locator('#completeTask').nth(0).click()
    }

    async function dateDifference(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const differenceInMs = Math.abs(d2 - d1);
        const differenceInDays = differenceInMs / (1000 * 60 * 60 * 24);
        return differenceInDays.toString();
    }

    async function Status(ResolutionAndClosure) {
        if (ResolutionAndClosure.ApprovalStatus === "Aborted") {
            await IndexViews(ResolutionAndClosure)
        }
        else {
            await ResetSettings()
        }
        await page.locator('#Search').click();
        await page.locator('#AccidentId').fill(AccidentRegisteration.AccidentId)
        await page.locator('#basicsearch').click()
        await ScreenSize()
        const totalDivText = await page.locator('.ps-1').nth(1).innerText();
        const totalNumber = totalDivText.match(/\d+/)[0];
        expect(totalNumber).toBe("1")
        const accidentstatus = (await page.locator('[col-id="data.AccInjury.Status"]').last().textContent()).trim()
        const Approvalstatus = (await page.locator('[col-id="data.AFN.ApprovalStatus"]').last().textContent()).trim()
        await expect.soft(accidentstatus).toBe(ResolutionAndClosure.Status)
        await expect.soft(Approvalstatus).toBe(ResolutionAndClosure.ApprovalStatus)
        await ResetSettings()

    }

    async function ResetSettings() {
        await page.locator('#FormTools').click()
        await page.locator('#ResetSettings').click()
        await page.locator('#Yes').click()
        await page.waitForTimeout(2000)
    }
    async function IndexViews(data) {
        await
            await page.locator('#IndexViews').click()
        await page.locator('//*[@id="Views"]').hover()
        if (data.ApprovalStatus === "Approved and Closed") {
            await page.locator(`//*[@id="DefaultView"] `).click()
        } else {
            await page.locator(`//*[@id="${data.ApprovalStatus} RecordsView"] `).click()
        }
        await page.waitForTimeout(2000)

    }
    async function ScreenSize() {
        await page.locator('#FormTools').click()
        await page.locator('#Settings').click()
        await page.locator('[id="Size To Fit"]').click()
    }

    async function Navigation(data) {
        for (let i = 0; i < data.length; i++) {
            if (i < data.length - 1 && !(await page.locator('a[datainfo="' + data[i + 1] + '"]').isVisible())) {
                await page.click('a[datainfo="' + data[i] + '"]');
            }
            if (i === data.length - 1 && await page.locator('a[datainfo="' + data[i] + '"]').isVisible()) {
                await page.click('a[datainfo="' + data[i] + '"]');
            }
        }
    }

    async function ExtractAccidentID() {
        const totalDivText = (await page.locator('#SerialNumber_SerialNumber').inputValue()).trim();
        const paddedNumber = String(totalDivText).padStart(4, '0');
        return paddedNumber;
    }
    async function ActionButtons(data) {
        await page.locator('#Actionsbutton0').click();
        await page.locator('//span[text()="' + data + '"]').click()
    }

})