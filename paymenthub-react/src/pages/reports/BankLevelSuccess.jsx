import React from "react";
import GenericReportTemplate from "./GenericReportTemplate";

const BankLevelSuccess = () => {
  return (
    <GenericReportTemplate
      title="Bank Level Success Rate"
      description="Examine transaction success rates categorized by issuing banks."
    />
  );
};

export default BankLevelSuccess;
