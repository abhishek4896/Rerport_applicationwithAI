import { ExpressionBuilder, TableExpressionBuilder } from '@emitrix-io/expression-builder-ui';
import { Divide } from 'lucide-react';
import { useState } from 'react';

function CreateExpressionBuilder(options) {

  const [fieldValue, setFieldValue] = useState();
  const [savedFieldExpressions, setSavedFieldExpressions] = useState([]);

  // Table Expression Builder State
  const [tableValue, setTableValue] = useState();
  const [savedTableQueries, setSavedTableQueries] = useState([]);

  const handleFieldSave = (newValue) => {
    console.log('💾 Field expression saved:', newValue);
    setFieldValue(newValue);
    setSavedFieldExpressions((prev) => [...prev, newValue]);
  };

  const handleFieldChange = (newValue) => {
    console.log('📝 Field expression changed:', newValue);
    setFieldValue(newValue);
  };

  // Table Expression Handlers
  const handleTableSave = (newValue) => {
    console.log('💾 Table query saved:', newValue);
    setTableValue(newValue);
    setSavedTableQueries((prev) => [...prev, newValue]);
  };

  const handleTableChange = (newValue) => {
    console.log('📝 Table query changed:', newValue);
    setTableValue(newValue);
  };

  return (
  <div>  <ExpressionBuilder
                apiBaseUrl="http://localhost:4001"
                value={fieldValue}
                onChange={handleFieldChange}
                onSave={handleFieldSave}
                showTestPanel={true} 
                placeholder="Click the settings icon to start building field expressions..."
              />

<TableExpressionBuilder
                apiBaseUrl="http://localhost:4001"
                value={tableValue}
                onChange={handleTableChange}
                onSave={handleTableSave}
                showTestPanel={true}
                placeholder="Click the settings icon to configure table query..."
              /></div>
 )
}
export default CreateExpressionBuilder;

