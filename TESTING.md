# 🧪 Template Builder - Testing Guide

Complete guide to test all features and verify saved data structure.

---

## 📋 Table of Contents

1. [Quick Test Checklist](#quick-test-checklist)
2. [Feature Testing](#feature-testing)
3. [Data Structure Verification](#data-structure-verification)
4. [Console Test Scripts](#console-test-scripts)
5. [Expected Results](#expected-results)

---

## ✅ Quick Test Checklist

### **Basic Flow:**
- [ ] Navigate to Template Browser
- [ ] Click "Browse" on BRSR template
- [ ] Fill template details modal
- [ ] Template Builder opens with correct data
- [ ] Edit template name/description in right sidebar
- [ ] Save template
- [ ] Template appears in Custom Templates

### **Manual Section Creation:**
- [ ] Drag section (e.g., A1) to canvas
- [ ] Modal opens with Manual/AI choice
- [ ] Select "Manual Creation"
- [ ] Empty section appears on canvas
- [ ] Drag text component into section
- [ ] Fill text content
- [ ] Click "Map to Expression" button
- [ ] Expression Builder modal opens
- [ ] Build expression and save
- [ ] Component marked as expression
- [ ] Save template
- [ ] Verify `creationMethod: "manual"` in saved data

### **AI Section Creation:**
- [ ] Drag section (e.g., A1) to canvas
- [ ] Modal opens with Manual/AI choice
- [ ] Select "AI Generation"
- [ ] 16 fields displayed for A1
- [ ] Fill some fields manually
- [ ] Double-click a field
- [ ] Expression Builder opens
- [ ] Build expression and save
- [ ] Field marked with "Expression" badge
- [ ] Fill more fields
- [ ] Click "Generate with AI"
- [ ] Section created with text component
- [ ] Text shows comma-separated values
- [ ] Save template
- [ ] Verify `creationMethod: "ai"` and `aiFieldData` in saved data

### **Component Expression Mapping:**
- [ ] Text Component - Map to Expression works
- [ ] Table Component - Map to Expression works
- [ ] Expression values saved correctly
- [ ] Unmap expression works

### **Resource Search:**
- [ ] Click [Resource] button in text component
- [ ] Modal shows Field/Table/Metric options
- [ ] Click option inserts placeholder
- [ ] Placeholder appears at cursor position

### **Markdown Formatting:**
- [ ] Bold formatting works (**text**)
- [ ] Italic formatting works (*text*)
- [ ] Lists work (- item)
- [ ] Preview mode shows formatted text

---

## 🧪 Feature Testing

### **1. Template Details Editing**

**Test Steps:**
1. Open Template Builder
2. Look at right sidebar → Template Details
3. Click on "Name" field
4. Type new name
5. Click outside
6. Verify page header updates immediately
7. Edit "Description" field
8. Click outside
9. Verify changes saved

**Expected Result:**
✅ Name and Description editable
✅ Framework and Output Format locked (gray, with lock icon)
✅ Changes reflect immediately in page header
✅ Changes saved when template saved

---

### **2. Manual Section Creation**

**Test Steps:**
1. Drag "A1: Details of the Listed Entity" to canvas
2. Modal appears: "How would you like to create?"
3. Click "Manual Creation"
4. Click "Create Manually"
5. Empty section appears on canvas
6. Drag "Text" component from right sidebar into section
7. Type content in text component
8. Click "Map to Expression"
9. Expression Builder opens
10. Build expression: e.g., `CONCAT("Company: ", field1)`
11. Click Save in Expression Builder
12. Component shows "Mapped to expression"
13. Click "Save Template"

**Expected Result:**
✅ Section created empty
✅ Components can be dragged in
✅ Expression Builder works
✅ Expression saved in component
✅ Saved object has:
```javascript
{
  creationMethod: "manual",
  aiFieldData: null,
  components: [
    {
      type: "text",
      isExpression: true,
      expressionValue: "CONCAT('Company: ', field1)"
    }
  ]
}
```

---

### **3. AI Section Creation (No Expressions)**

**Test Steps:**
1. Drag "A1: Details of the Listed Entity" to canvas
2. Modal appears
3. Click "AI Generation"
4. 16 fields displayed
5. Fill fields manually:
   - CIN: L12345MH2020PLC123456
   - Name: ABC Corporation Ltd
   - Year: 2020
   - Email: contact@abc.com
6. Click "Generate with AI"
7. Section created with text component
8. Text shows: "CIN: L12345..., Name: ABC Corp..., Year: 2020, Email: contact@abc.com"
9. Click "Save Template"

**Expected Result:**
✅ Text component generated with comma-separated values
✅ Saved object has:
```javascript
{
  creationMethod: "ai",
  aiFieldData: {
    cin: { value: "L12345MH2020PLC123456", isExpression: false },
    listed_entity_name: { value: "ABC Corporation Ltd", isExpression: false },
    year_of_incorporation: { value: "2020", isExpression: false },
    email: { value: "contact@abc.com", isExpression: false }
  },
  components: [
    {
      type: "text",
      content: "CIN: L12345..., Name: ABC Corp..., Year: 2020, Email: contact@abc.com",
      isExpression: false,
      expressionValue: null
    }
  ]
}
```

---

### **4. AI Section Creation (With Expressions)**

**Test Steps:**
1. Drag "A1: Details of the Listed Entity" to canvas
2. Modal appears
3. Click "AI Generation"
4. Fill some fields manually:
   - CIN: L12345MH2020PLC123456 (manual)
   - Name: ABC Corporation Ltd (manual)
5. Double-click "Year of Incorporation" field
6. Expression Builder opens
7. Build expression: `GET_FIELD(company.incorporation_year)`
8. Click Save
9. Field shows "Expression" badge
10. Double-click "Email" field
11. Build expression: `CONCAT(contact.email, "@company.com")`
12. Click Save
13. Click "Generate with AI"
14. Section created
15. Click "Save Template"

**Expected Result:**
✅ Fields with expressions marked with badge
✅ Generated text includes expression strings
✅ Saved object has:
```javascript
{
  creationMethod: "ai",
  aiFieldData: {
    cin: { value: "L12345MH2020PLC123456", isExpression: false },
    listed_entity_name: { value: "ABC Corporation Ltd", isExpression: false },
    year_of_incorporation: { 
      value: "GET_FIELD(company.incorporation_year)", 
      isExpression: true 
    },
    email: { 
      value: "CONCAT(contact.email, '@company.com')", 
      isExpression: true 
    }
  },
  components: [
    {
      type: "text",
      content: "CIN: L12345..., Year: GET_FIELD(...), Email: CONCAT(...)",
      isExpression: true,
      expressionValue: "{...all field data...}"
    }
  ]
}
```

---

### **5. Table Expression Mapping**

**Test Steps:**
1. Create section manually
2. Drag "Table" component into section
3. Add/edit table rows and columns
4. Click "Map to Expression"
5. Table Expression Builder opens
6. Build table query: `SELECT * FROM employees WHERE year=2024`
7. Click Save
8. Component shows "Mapped to expression"
9. Save template

**Expected Result:**
✅ Table Expression Builder opens
✅ Table query saved
✅ Saved object has:
```javascript
{
  type: "table",
  content: { headers: [...], rows: [...] },
  isExpression: true,
  expressionValue: "SELECT * FROM employees WHERE year=2024"
}
```

---

### **6. Section Creation Modal State Reset**

**Test Steps:**
1. Drag A1 section to canvas
2. Select "AI Generation"
3. Fill some fields
4. Click "Generate with AI"
5. Section created
6. Drag A2 section to canvas
7. Verify modal shows choice screen (not stuck in AI mode)
8. Verify fields are empty (not showing A1 data)

**Expected Result:**
✅ Modal resets between sections
✅ Always shows Manual/AI choice first
✅ No data carried over from previous section

---

## 🔍 Data Structure Verification

### **Console Test Script:**

Open Browser DevTools (F12) → Console, then paste:
```javascript
// ==================================================
// COMPLETE TEMPLATE VERIFICATION SCRIPT
// ==================================================

console.clear();
console.log('🧪 TEMPLATE BUILDER - DATA VERIFICATION');
console.log('=========================================\n');

// 1. Get all templates
const templatesList = localStorage.getItem('emitrix_saved_templates_list');
const list = JSON.parse(templatesList);

console.log('📋 Total Templates Saved:', list.length);
console.log('Templates:', list.map(t => ({
  name: t.templateName,
  id: t.templateId,
  savedAt: new Date(t.savedAt).toLocaleString()
})));

// 2. Get latest template
const latestTemplate = list[list.length - 1];
console.log('\n🎯 Testing Latest Template:');
console.log('   Name:', latestTemplate.templateName);
console.log('   ID:', latestTemplate.templateId);

// 3. Get full template data
const fullTemplate = localStorage.getItem(`emitrix_template_${latestTemplate.templateId}`);
const templateData = JSON.parse(fullTemplate);

// 4. Verify Template Metadata
console.log('\n📦 TEMPLATE METADATA:');
console.log('================');
console.log('✓ Template Name:', templateData.templateName);
console.log('✓ Description:', templateData.description);
console.log('✓ Template Type:', templateData.templateType);
console.log('✓ Base Template:', templateData.baseTemplate);
console.log('✓ Output Format:', templateData.outputFormat);
console.log('✓ Layout Mode:', templateData.layoutMode);
console.log('✓ Created At:', new Date(templateData.createdAt).toLocaleString());
console.log('✓ Saved At:', new Date(templateData.savedAt).toLocaleString());

// 5. Verify Sections
console.log('\n📊 CANVAS ITEMS (SECTIONS):');
console.log('================');
console.log('Total Sections:', templateData.canvasItems?.length || 0);

if (templateData.canvasItems && templateData.canvasItems.length > 0) {
  templateData.canvasItems.forEach((section, i) => {
    console.log(`\n📦 Section ${i + 1}:`);
    console.log('   ├─ ID:', section.id);
    console.log('   ├─ Subsection ID:', section.subsectionId);
    console.log('   ├─ Subsection Name:', section.subsectionName);
    console.log('   ├─ Section ID:', section.sectionId);
    console.log('   ├─ Section Name:', section.sectionName);
    console.log('   ├─ ✅ Creation Method:', section.creationMethod);
    console.log('   ├─ Has AI Data:', section.aiFieldData !== null);
    
    // Check AI Field Data
    if (section.aiFieldData) {
      console.log('   ├─ 🤖 AI FIELD DATA:');
      Object.entries(section.aiFieldData).forEach(([fieldId, fieldData]) => {
        console.log(`   │  ├─ ${fieldId}:`);
        console.log(`   │  │  ├─ Value: ${fieldData.value}`);
        console.log(`   │  │  └─ Is Expression: ${fieldData.isExpression}`);
      });
    }
    
    console.log('   └─ Total Components:', section.components?.length || 0);
    
    // Check Components
    if (section.components && section.components.length > 0) {
      section.components.forEach((comp, j) => {
        console.log(`      📝 Component ${j + 1}:`);
        console.log('         ├─ ID:', comp.id);
        console.log('         ├─ Type:', comp.type);
        console.log('         ├─ ✅ Is Expression:', comp.isExpression);
        console.log('         ├─ Has Expression Value:', comp.expressionValue !== null);
        
        if (comp.expressionValue) {
          console.log('         ├─ ✨ Expression Value:', 
            typeof comp.expressionValue === 'string' && comp.expressionValue.length > 100
              ? comp.expressionValue.substring(0, 100) + '...'
              : comp.expressionValue
          );
        }
        
        if (comp.type === 'text') {
          console.log('         └─ Content Preview:', 
            comp.content.length > 80 
              ? comp.content.substring(0, 80) + '...' 
              : comp.content
          );
        }
      });
    }
  });
} else {
  console.log('⚠️ No sections found in template!');
}

// 6. Summary
console.log('\n✅ VERIFICATION SUMMARY:');
console.log('================');

const totalSections = templateData.canvasItems?.length || 0;
const aiSections = templateData.canvasItems?.filter(s => s.creationMethod === 'ai').length || 0;
const manualSections = templateData.canvasItems?.filter(s => s.creationMethod === 'manual').length || 0;
const totalComponents = templateData.canvasItems?.reduce((sum, s) => sum + (s.components?.length || 0), 0) || 0;
const expressionComponents = templateData.canvasItems?.reduce((sum, s) => 
  sum + (s.components?.filter(c => c.isExpression).length || 0), 0) || 0;

console.log('📊 Sections:');
console.log('   ├─ Total:', totalSections);
console.log('   ├─ AI Created:', aiSections);
console.log('   └─ Manual Created:', manualSections);

console.log('\n📝 Components:');
console.log('   ├─ Total:', totalComponents);
console.log('   └─ With Expressions:', expressionComponents);

console.log('\n🎯 DATA STRUCTURE CHECK:');

// Check if all required fields exist
const hasCreationMethod = templateData.canvasItems?.every(s => s.hasOwnProperty('creationMethod')) ?? false;
const hasAiFieldData = templateData.canvasItems?.every(s => s.hasOwnProperty('aiFieldData')) ?? false;
const hasExpressionValue = templateData.canvasItems?.every(s => 
  s.components?.every(c => c.hasOwnProperty('expressionValue')) ?? true
) ?? false;

console.log('   ├─ ✅ creationMethod exists:', hasCreationMethod);
console.log('   ├─ ✅ aiFieldData exists:', hasAiFieldData);
console.log('   └─ ✅ expressionValue exists:', hasExpressionValue);

// 7. Show full JSON
console.log('\n📋 FULL JSON STRUCTURE:');
console.log('================');
console.log(JSON.stringify(templateData, null, 2));

console.log('\n✅ VERIFICATION COMPLETE!\n');
```

---

## 📊 Expected Results

### **1. Manual Section (No Expressions):**
```json
{
  "id": "section_uuid_123",
  "subsectionId": "a1",
  "subsectionName": "A1: Details of the Listed Entity",
  "creationMethod": "manual",
  "aiFieldData": null,
  "components": [
    {
      "id": "comp_uuid_456",
      "type": "text",
      "content": "Some manual text here",
      "isExpression": false,
      "expressionValue": null
    }
  ]
}
```

---

### **2. Manual Section (With Expression):**
```json
{
  "id": "section_uuid_123",
  "subsectionId": "b1",
  "creationMethod": "manual",
  "aiFieldData": null,
  "components": [
    {
      "id": "comp_uuid_456",
      "type": "text",
      "content": "Policy details...",
      "isExpression": true,
      "expressionValue": "CONCAT('Policy: ', policy_name)"
    },
    {
      "id": "comp_uuid_789",
      "type": "table",
      "content": {
        "headers": ["Policy", "Year"],
        "rows": [["Policy 1", "2024"]]
      },
      "isExpression": true,
      "expressionValue": "SELECT * FROM policies WHERE year=2024"
    }
  ]
}
```

---

### **3. AI Section (No Expressions):**
```json
{
  "id": "section_uuid_123",
  "subsectionId": "a1",
  "creationMethod": "ai",
  "aiFieldData": {
    "cin": {
      "value": "L12345MH2020PLC123456",
      "isExpression": false
    },
    "listed_entity_name": {
      "value": "ABC Corporation Ltd",
      "isExpression": false
    },
    "year_of_incorporation": {
      "value": "2020",
      "isExpression": false
    }
  },
  "components": [
    {
      "id": "comp_uuid_456",
      "type": "text",
      "content": "Corporate Identity Number (CIN): L12345MH2020PLC123456, Name of the Listed Entity: ABC Corporation Ltd, Year of Incorporation: 2020",
      "isExpression": false,
      "expressionValue": null
    }
  ]
}
```

---

### **4. AI Section (With Expressions):**
```json
{
  "id": "section_uuid_123",
  "subsectionId": "a1",
  "creationMethod": "ai",
  "aiFieldData": {
    "cin": {
      "value": "L12345MH2020PLC123456",
      "isExpression": false
    },
    "listed_entity_name": {
      "value": "ABC Corporation Ltd",
      "isExpression": false
    },
    "year_of_incorporation": {
      "value": "GET_FIELD(company.incorporation_year)",
      "isExpression": true
    },
    "email": {
      "value": "CONCAT(contact.email, '@company.com')",
      "isExpression": true
    }
  },
  "components": [
    {
      "id": "comp_uuid_456",
      "type": "text",
      "content": "Corporate Identity Number (CIN): L12345MH2020PLC123456, Name of the Listed Entity: ABC Corporation Ltd, Year of Incorporation: GET_FIELD(company.incorporation_year), E-mail: CONCAT(contact.email, '@company.com')",
      "isExpression": true,
      "expressionValue": "{\"cin\":{\"value\":\"L12345MH2020PLC123456\",\"isExpression\":false},\"listed_entity_name\":{\"value\":\"ABC Corporation Ltd\",\"isExpression\":false},\"year_of_incorporation\":{\"value\":\"GET_FIELD(company.incorporation_year)\",\"isExpression\":true},\"email\":{\"value\":\"CONCAT(contact.email, '@company.com')\",\"isExpression\":true}}"
    }
  ]
}
```

---

## 🎯 Quick Verification Checklist

After running the console script, verify:

- [ ] `creationMethod` exists in all sections
- [ ] `creationMethod` is "manual" or "ai"
- [ ] `aiFieldData` is `null` for manual sections
- [ ] `aiFieldData` is object for AI sections
- [ ] `aiFieldData` fields have `value` and `isExpression`
- [ ] `expressionValue` exists in all components
- [ ] `expressionValue` is `null` when `isExpression` is `false`
- [ ] `expressionValue` has value when `isExpression` is `true`
- [ ] Template metadata saved correctly
- [ ] All sections saved correctly
- [ ] All components saved correctly

---

## 🐛 Common Issues

### **Issue 1: expressionValue is undefined**
**Solution:** Update `useTemplateBuilder.js` → `getTemplateData()` to include `expressionValue: comp.expressionValue`

### **Issue 2: creationMethod is undefined**
**Solution:** Verify modal passes `creationMethod` when calling `onConfirm()`

### **Issue 3: aiFieldData is undefined**
**Solution:** Verify modal passes `aiFieldData` when AI generation selected

### **Issue 4: Modal stuck in AI mode**
**Solution:** Verify `useEffect` in SectionCreationModal resets state when section changes

### **Issue 5: Expression Builder doesn't open**
**Solution:** Verify package `@emitrix-io/expression-builder-ui` is installed

------------------------------------------

## ALL TEMPLATES: 
const templatesList = JSON.parse(localStorage.getItem('emitrix_saved_templates_list'));
console.log('📋 All Templates:', templatesList);

## GET SPECIFIC REPROT ID VIA NAME: 
const testingReport = templatesList.find(t => t.templateName === 'Testing_report');
console.log('🎯 Testing Report ID:', testingReport.templateId);

## Full Template Date 
const templateId = testingReport.templateId; // Use the actual ID
const fullTemplate = JSON.parse(localStorage.getItem(`emitrix_template_${templateId}`));
console.log('📊 Full Template JSON:', fullTemplate);

## To Make A Copy on Clipborad:
copy(fullTemplate);
console.log('✅ Template JSON copied to clipboard! Paste it somewhere.');

## To Make A Copy on Clipborad:
const templatesList = JSON.parse(localStorage.getItem('emitrix_saved_templates_list'));
const testsTwo = templatesList.find(t => t.templateName === 'Tests_two');
console.log('🎯 Template ID:', testsTwo.templateId);

const fullTemplate = JSON.parse(localStorage.getItem(`emitrix_template_${testsTwo.templateId}`));
console.log('📊 Full Template JSON:');
console.log(JSON.stringify(fullTemplate, null, 2));

## To Test A Copy on Clipborad:
const reports = JSON.parse(localStorage.getItem('emitrix_saved_reports'));
console.log(reports[0]);
// Check aiGenerated, aiPrompt, aiGeneratedAt fields

## 1 First, find your report ID from the list
const reportsList = JSON.parse(localStorage.getItem('emitrix_saved_reports'));
console.log('📋 All Reports:', reportsList);

## 2 Find "Reporttestai"
const reporttestai = reportsList.find(r => r.reportName === 'Reporttestai');
console.log('🎯 Report ID:', reporttestai.reportId);

## 2. Get the full report data
const reportId = reporttestai.reportId;
const fullReport = JSON.parse(localStorage.getItem(`emitrix_report_${reportId}`));
console.log('📊 Full Report JSON:', fullReport);

## 3. Copy to clipboard (easier to paste)
copy(fullReport);
console.log('✅ Report JSON copied to clipboard! Paste it somewhere.');