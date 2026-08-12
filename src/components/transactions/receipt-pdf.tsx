import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 11, fontFamily: "Helvetica" },
  header: {
    textAlign: "center",
    marginBottom: 16,
    borderBottom: 1,
    borderColor: "#E5E7EB",
    paddingBottom: 12,
  },
  schoolName: { fontSize: 14, fontWeight: 700, color: "#0B1F3A" },
  subtitle: { fontSize: 9, color: "#4B5566", marginTop: 2 },
  label: {
    textAlign: "center",
    fontSize: 9,
    color: "#4B5566",
    letterSpacing: 1,
    marginBottom: 4,
  },
  amount: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottom: 1,
    borderColor: "#F3F4F6",
  },
  rowLabel: { color: "#4B5566" },
  rowValue: { color: "#0B1F3A", fontWeight: 700 },
  footer: {
    marginTop: 20,
    paddingTop: 12,
    borderTop: 1,
    borderColor: "#E5E7EB",
    textAlign: "center",
  },
  footerText: { fontSize: 8, color: "#4B5566" },
});

type ReceiptPDFProps = {
  reference: string;
  type: string;
  amount: number;
  status: string;
  date: string;
  time: string;
  description: string | null;
  studentName: string;
  accountNumber: string;
  counterpartyLabel: string | null;
  counterpartyValue: string | null;
};

export default function ReceiptPDF(props: ReceiptPDFProps) {
  const amountColor = props.status === "completed" ? "#0F9D77" : "#D64545";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.schoolName}>Federal Polytechnic Ilaro</Text>
          <Text style={styles.subtitle}>
            Student Online Banking System (SOBS)
          </Text>
        </View>

        <Text style={styles.label}>TRANSACTION RECEIPT</Text>
        <Text style={[styles.amount, { color: amountColor }]}>
          {`N${props.amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`}
        </Text>

        <Row label="Student" value={props.studentName} />
        <Row label="Account Number" value={props.accountNumber} />
        <Row label="Reference" value={props.reference} />
        <Row label="Type" value={props.type.replace("_", " ")} />
        {props.counterpartyLabel && props.counterpartyValue && (
          <Row
            label={props.counterpartyLabel}
            value={props.counterpartyValue}
          />
        )}
        {props.description && (
          <Row label="Description" value={props.description} />
        )}
        <Row label="Date" value={props.date} />
        <Row label="Time" value={props.time} />
        <Row label="Status" value={props.status} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            This is a simulated transaction generated within an academic Final
            Year Project. No real funds were transferred and this receipt has no
            monetary value.
          </Text>
        </View>
      </Page>
    </Document>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}
