
import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import Image from "next/image";

const Calculator: React.FC = () => {
  const [amount, setAmount] = useState<number | string>("");
  const [percentage, setPercentage] = useState<number | string>("");
  const [brokerage, setBrokerage] = useState<number | null>(null);
  const [installments, setInstallments] = useState<number[]>([]);

  const calculate = () => {
    const amt = Number(amount);
    const perc = Number(percentage);

    if (amt <= 0 || perc <= 0) {
      alert("Please enter valid values");
      return;
    }

    const brokerageAmount = (amt * perc) / 100;
    setBrokerage(brokerageAmount);

    const perInstallment = brokerageAmount / 4;
    setInstallments([perInstallment, perInstallment, perInstallment, perInstallment]);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        background: "linear-gradient(135deg, #4facfe, #00f2fe)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background waves */}
      <Box
        sx={{
          position: "absolute",
          width: "200%",
          height: "200%",
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 0%, transparent 70%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15) 0%, transparent 70%)",
          animation: "moveWaves 12s infinite linear",
        }}
      />
      <style jsx global>{`
        @keyframes moveWaves {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-50px, -30px);
          }
          100% {
            transform: translate(0, 0);
          }
        }
      `}</style>

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 2 }}>
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            overflow: "hidden",
          }}
        >
          <CardContent>
            {/* Header with vector image */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                mb: 2,
              }}
            >
              
              <Typography
                variant="h4"
                align="center"
                fontWeight="bold"
                gutterBottom
                color="primary"
              >
                Brokerage Calculator
              </Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Input Fields */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <TextField
                label="Main Amount"
                type="number"
                fullWidth
                variant="outlined"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <TextField
                label="Percentage (%)"
                type="number"
                fullWidth
                variant="outlined"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
              />
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={calculate}
                sx={{ borderRadius: 2, py: 1.2, fontWeight: "bold" }}
              >
                Calculate
              </Button>
            </Box>

            {/* Results */}
            {brokerage !== null && (
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" fontWeight="bold">
                  Results
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Total Brokerage: <strong>₹{brokerage.toFixed(2)}</strong>
                </Typography>

                <Typography variant="body1" sx={{ mt: 2 }}>
                  Installments:
                </Typography>
                <List>
                  {installments.map((inst, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        border: "1px solid #e0e0e0",
                        borderRadius: 2,
                        my: 1,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      }}
                    >
                      <ListItemText
                        primary={`Installment ${index + 1}`}
                        secondary={`₹${inst.toFixed(2)}`}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Calculator;


