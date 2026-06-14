import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../Modal";
import Summary from "./Summary";
import Detail from "./Detail";
import { TabBar, Tab } from "./common";

export default function Report() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = [
    { id: "summary", label: t("report.summary") },
    { id: "detail", label: t("report.detail") },
  ];

  return (
    <Modal className="max-w-md">
      <div className="p-6">
        <TabBar
          activeIndex={activeIndex}
          onPress={setActiveIndex}
          tabs={tabs}
        />
        <div className="mt-2 max-h-[60vh] overflow-y-auto pr-1">
          <Tab active={activeIndex === 0}>
            <Summary />
          </Tab>
          <Tab active={activeIndex === 1}>
            <Detail />
          </Tab>
        </div>
      </div>
    </Modal>
  );
}
