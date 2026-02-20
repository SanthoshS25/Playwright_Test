import { test, expect } from '@playwright/test';

test('Accident&injuries', async ({ page }) => {
    await page.goto('https://effivity-sea-int-app.effivity.com/WebApp/account/domain');

    await page.getByRole('textbox', { name: 'Domain name *' }).fill('effivity_praveen_int');
    await page.getByRole('button', { name: ' Submit' }).click();
    await page.getByRole('textbox', { name: 'User name or email *' }).fill('admin');

    await page.getByRole('textbox', { name: 'Password *' }).fill('Pittu@15');

    await page.getByRole('button', { name: ' Log in' }).click();
    await page.getByText('IMS', { exact: true }).click();
    await page.getByRole('link', { name: ' Accident and Injuries' }).click();
    await page.locator('#Actionsbutton0').click();
    await page.getByText('Reopen - Accident and Injuries').click();

    expect.soft((await page.locator('#Title').inputValue()).trim()).toBe('Test')
    expect.soft((await page.locator('#CompanyName').textContent()).replace(/×/g, '').trim()).toBe('Chengdu Nefab Packaging Engineering Co., Ltd.')
    expect.soft((await page.locator('#Company-HSManager').textContent()).trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#Initiator').textContent()).trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#PhysicalLocation').textContent()).replace(/All sites/g, '').replace(/×/g, '').trim()).toBe('CN - Nefab Chengdu - Chengdu Office')
    expect.soft((await page.locator('#AccidentId').textContent()).trim()).toBe('AIN-CHENG-0074')
    expect.soft((await page.locator('#EmployeeName').inputValue()).trim()).toBe('Ravitest')
    expect.soft((await page.locator('#ReportingUnitName').textContent()).trim()).toBe('Chengdu Nefab Packaging Engineering Co., Ltd.')
    expect.soft((await page.locator('#Companycode').textContent()).trim()).toBe('CHENG')
    expect.soft((await page.locator('#EmployeeEMail').inputValue()).trim()).toBe('test@gmail.com')
    expect.soft((await page.locator('#Phonenumberofpersoncompletingtheform').inputValue()).trim()).toBe("'12345678'")
    expect.soft((await page.locator('#Region').textContent()).trim()).toBe('APAC')
    expect.soft((await page.locator('#Firstname').inputValue()).trim()).toBe('Ravi')
    expect.soft((await page.locator('#Lastname').inputValue()).trim()).toBe('R')
    expect.soft((await page.locator('#Employeephonenumber').inputValue()).trim()).toBe('1234567890')
    expect.soft((await page.locator('#EmployeeId').inputValue()).trim()).toBe('test001')
    expect.soft((await page.locator('#AccInjuryDatetimeofaccident').inputValue()).trim()).toBe('2026-01-02 18:45')
    expect.soft((await page.locator('#Whatwastheemployeedoing').inputValue()).trim()).toBe('still simply')
    expect.soft((await page.locator('#ObjectSubstance').inputValue()).trim()).toBe('test htted')
    expect.soft((await page.locator('#Wheredidtheincidenthappen').textContent()).replace(/×/g, '').trim()).toBe('Common Areas')
    expect.soft((await page.locator('#AccInjuryDatewhenreported').inputValue()).trim()).toBe('2026-01-02 18:47')
    expect.soft((await page.locator('#Describeindetailwhathappened').inputValue()).trim()).toBe('test')
    expect.soft(await page.locator('#KindofeventsufferedbytheemployeeInjury')).toBeChecked()
    expect.soft((await page.locator('#Possiblecause').textContent()).replace(/×/g, '').trim()).toBe('Slip, Trip no fall')
    expect.soft((await page.locator('#Actionproposal').inputValue()).trim()).toBe('actions')
    expect.soft((await page.locator('#Injurytype').textContent()).replace(/×/g, '').trim()).toBe('Amputations')
    expect.soft((await page.locator('#Partofbodyaffected').textContent()).replace(/×/g, '').trim()).toBe('Ankle')
    expect.soft(await page.locator('#IstheaccidentvictimatemporaryworkerYes')).toBeChecked()//id="IstheaccidentvictimatemporaryworkerYes"
    expect.soft((await page.locator('#AccInjuryActionsDateofbirth').inputValue()).trim()).toBe('2019-10-19')
    expect.soft((await page.locator('#AccInjuryActionsDateofhire').inputValue()).trim()).toBe('2024-10-24')
    expect.soft((await page.locator('#AccInjuryActionsTimeemployeestartedtowork').inputValue()).trim()).toBe('00:15')
    expect.soft(await page.locator('#GenderMale')).toBeChecked()//GenderMale
    expect.soft((await page.locator('#TemporaryworkerIDoptional').inputValue()).trim()).toBe('OptionalTest001')
    expect.soft((await page.locator('#Rootcauseanalysis').inputValue()).trim()).toBe('This is the test root analysis')
    expect.soft((await page.locator('#Unsafeconditions').textContent()).replace(/×/g, '').trim()).toBe('Congested or restricted work area')
    expect.soft((await page.locator('#Unsafeacts').textContent()).replace(/×/g, '').trim()).toBe('By-pass or failure to follow safety instructions')
    await page.locator('#Unsafeconditions').click();
        await page.click('//*[@id="Unsafeconditions"]//*[@role="option"]//span[text()="Defective safety device"]')
        await page.locator('#Unsafeacts').click();
        await page.click('//*[@id="Unsafeacts"]//*[@role="option"]//span[text()="Entering restricted areas"]')
        expect.soft((await page.locator('#Unsafeconditions').textContent()).replace(/×/g, '').trim()).toBe('Defective safety device')
    expect.soft((await page.locator('#Unsafeacts').textContent()).replace(/×/g, '').trim()).toBe('Entering restricted areas')
    expect.soft(await page.locator('#AccInjuryActionsDidinjuryoccurwhileusingmechanicalequipmentyes')).toBeChecked()//AccInjuryActionsDidinjuryoccurwhileusingmechanicalequipmentyes
    expect.soft((await page.locator('#Specificsideofthebody').textContent()).replace(/×/g, '').trim()).toBe('Left')
    expect.soft((await page.locator('#FirstAidadministered').textContent()).replace(/×/g, '').trim()).toBe('Yes')
    expect.soft((await page.locator('#Equipmenttype').inputValue()).trim()).toBe('this is the test equipment')
    expect.soft((await page.locator('#Manufacturer').inputValue()).trim()).toBe('test manufacturer')
    expect.soft((await page.locator('#MachineIDnumber').inputValue()).trim()).toBe('testmachineID001')
    expect.soft((await page.locator('#Witnessedbywhenapplicable').inputValue()).trim()).toBe('this is the test')
    expect.soft((await page.locator('#Briefaccidentdescriptionbywitness').inputValue()).trim()).toBe('test description')
    expect.soft((await page.locator('#FirstAiddescription').inputValue()).trim()).toBe('this is the first aid description')
    await page.locator('//h3[text()="Employee treatment at external facilities (optional)"]').click()
    expect.soft((await page.locator('#Employeetreatedinemergencyroom').textContent()).replace(/×/g, '').trim()).toBe('Yes')
    expect.soft((await page.locator('#Employeetreatedinmedicalfacility').textContent()).replace(/×/g, '').trim()).toBe('Yes')
    expect.soft((await page.locator('#EmployeehospitalizedasinPatient').textContent()).replace(/×/g, '').trim()).toBe('Yes')
    expect.soft((await page.locator('#Nameofphysician').inputValue()).trim()).toBe('Testperson')
    expect.soft((await page.locator('#Nameofmedicalfacility').inputValue()).trim()).toBe('testing clinic')
    expect.soft((await page.locator('#Addressofthefacility').inputValue()).trim()).toBe('chennai')
    expect.soft((await page.locator('#ContainmentAction').inputValue()).trim()).toBe('containment')
    expect.soft((await page.locator('#Containmentassignee').textContent()).replace(/×/g, '').trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#AccInjuryActionsContainmentdateContainmentActions30').inputValue()).trim()).toBe('2026-01-02')
    expect.soft((await page.locator('#Actionstatus').textContent()).replace(/×/g, '').trim()).toBe('Not started')
    expect.soft((await page.locator('#CorrectiveAction').inputValue()).trim()).toBe('corrective')
    expect.soft((await page.locator('#Correctiveassignee').textContent()).replace(/×/g, '').trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#AccInjuryActionsCorrectivedateCorrectiveActions0').inputValue()).trim()).toBe('2026-01-02')
    expect.soft((await page.locator('#Actionstatus2').textContent()).replace(/×/g, '').trim()).toBe('Not started')
    expect.soft((await page.locator('#PreventiveAction').inputValue()).trim()).toBe('preventive')
    expect.soft((await page.locator('#PreventiveAssignee').textContent()).replace(/×/g, '').trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#AccInjuryActionsPreventiveDatePreventiveActions20').inputValue()).trim()).toBe('2026-01-02')
    expect.soft((await page.locator('#Actionstatus3').textContent()).replace(/×/g, '').trim()).toBe('Not started')
    expect.soft((await page.locator('#TreatmentandfollowUp').inputValue()).trim()).toBe('This is the treatment followup')
    expect.soft((await page.locator('#Actionsverification').inputValue()).trim()).toBe('Test Actions verified')
    expect.soft(await page.locator('#RecordableAIYes')).toBeChecked()
    expect.soft(await page.locator('[id="IncidenttypeMedical aid"]')).toBeChecked()
    expect.soft(await page.locator('#JobrestrictionYes')).toBeChecked()
    expect.soft(await page.locator('#WorkdayslostYes')).toBeChecked()
    expect.soft(await page.locator('#JobtransferYes')).toBeChecked()
    expect.soft((await page.locator('#AccInjuryActionsStartdatejobrestriction').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#AccInjuryActionsEnddatejobrestriction').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#AccInjuryActionsStartdatelostdays').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#AccInjuryActionsEnddatelostdays').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#AccInjuryActionsStartdatejobtransfer').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#AccInjuryActionsEnddatejobtransfer').inputValue()).trim()).toBe('2026-01-03')
    expect.soft((await page.locator('#Totalrestrictiondays').inputValue()).trim()).toBe('0')
    expect.soft((await page.locator('#Totaldayslost').inputValue()).trim()).toBe('0')
    expect.soft((await page.locator('#Totaltransferdays').inputValue()).trim()).toBe('0')
    expect.soft((await page.locator('#Approver').textContent()).trim()).toBe('Praveen Pittu (EFFI1000)')
    expect.soft((await page.locator('#AFNDate').inputValue()).trim()).toBe('2026-01-05')
    await page.locator('[id="ApprovalStatusApproved and Closed"]').click()
    await page.locator('#Comments').fill('comments')
    // await page.waitForTimeout(5000)
    await page.locator('#savebutton').click()
    // await page.waitForTimeout(5000)





});