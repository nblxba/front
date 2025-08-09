import { useQuery } from "@tanstack/react-query";
import { getTransfers, getRates } from "./tonapi";
import {
  getAccountInformation,
  getAccountBalance,
  getAccountBalanceHistory,
} from "./backend";
import { useMemo } from "react";
import { Address } from "@ton/core";

function convertToUserFriendlyAddress(address: string): string {
  if (address.startsWith("EQ") || address.startsWith("UQ")) {
    return address;
  }

  if (address.startsWith("0:")) {
    const parsed = Address.parseRaw(address);
    return parsed.toString();
  }

  return address;
}

export async function getAccountBalanceHistoryData(address: string) {
  const backendHistory = await getAccountBalanceHistory(address);

  // Find TON asset history
  const tonHistory = backendHistory.find(
    (asset) =>
      asset.asset === "TON" ||
      asset.asset === "EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c",
  );

  if (!tonHistory?.history.length) {
    return [];
  }

  // Transform backend data to match expected format
  return tonHistory.history.map((point, index, array) => {
    const balance = Number(point.amount) / 10 ** 9; // Convert from nanotons
    const previousBalance =
      index > 0 ? Number(array[index - 1]?.amount ?? 0) / 10 ** 9 : balance;
    const transactionAmount = balance - previousBalance;

    return {
      time: point.timestamp * 1000, // Convert to milliseconds
      line: balance,
      bar: Math.abs(transactionAmount),
    };
  });
}

export async function getAccountInfo(address: string) {
  const COLORS = [
    "#FF4444",
    "#00AA55",
    "#0077FF",
    "#FF8800",
    "#8800FF",
    "#00CCCC",
    "#FF0088",
    "#88AA00",
    "#FF6600",
    "#4400AA",
  ];

  const backendBalance = await getAccountBalance(address);

  const convertedTokens = backendBalance.balance.map((item) => {
    if (item.asset === "TON") {
      return "TON";
    }
    return convertToUserFriendlyAddress(item.asset);
  });

  const allTokens = [
    "TON",
    ...convertedTokens.filter((token) => token !== "TON"),
  ];

  const rates = await getRates(allTokens);

  const jettonBalances = backendBalance.balance.map((item) => {
    const assetInfo =
      item.asset === "TON"
        ? {
            symbol: "TON",
            name: "Ton",
            decimals: 9,
          }
        : item.asset_information;
    const decimals = assetInfo.decimals ?? 9; // Default to 9 if null
    const balanceAmount = Number(item.amount) / 10 ** decimals;

    const rateKey =
      item.asset === "TON" ? "TON" : convertToUserFriendlyAddress(item.asset);
    const usdPrice = rates[rateKey]?.prices?.USD ?? 0;

    return {
      symbol: assetInfo.symbol ?? "Unknown",
      name: assetInfo.name ?? "Unknown Token",
      balance: balanceAmount,
      usdPrice: usdPrice,
      usdValue: balanceAmount * usdPrice,
      address: item.asset,
    };
  });

  const tonItem = backendBalance.balance.find(
    (item) =>
      item.asset === "EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c" ||
      item.asset === "TON",
  );

  const tonBalanceAmount = tonItem ? Number(tonItem.amount) / 10 ** 9 : 0;
  const tonPrice = rates.TON?.prices?.USD ?? 0;

  let totalBalances = [...jettonBalances];
  if (!tonItem) {
    totalBalances.push({
      symbol: "TON",
      name: "Ton",
      balance: tonBalanceAmount,
      usdPrice: tonPrice,
      usdValue: tonPrice * tonBalanceAmount,
      address: "EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c",
    });
  }

  totalBalances = totalBalances.sort((a, b) => b.usdValue - a.usdValue);

  const totalUSD = totalBalances.reduce(
    (total, jetton) => total + jetton.usdValue,
    0,
  );

  const colorAdjusted = totalBalances.map((jetton, index) => {
    const percentage = (jetton.usdValue / totalUSD) * 100;
    const color = index < 9 && percentage >= 5 ? (COLORS[index] ?? "") : "gray";
    return {
      ...jetton,
      percentage,
      color,
    };
  });

  return {
    name: "", // Will be provided by useAccountInformation hook
    balance: tonBalanceAmount,
    totalUSD,
    jettonBalances: colorAdjusted,
  };
}

export const useAddressTransfers = (addressStr: string) => {
  return useQuery({
    queryKey: ["transfers", addressStr],
    queryFn: () => getTransfers(addressStr),
  });
};

export function useAccountInfo(address: string) {
  return useQuery({
    queryKey: ["account", address],
    queryFn: () => getAccountInfo(address),
  });
}

export function useAccountInformation(address: string) {
  return useQuery({
    queryKey: ["accountInformation", address],
    queryFn: () => getAccountInformation(address),
  });
}

export function useAccountBalance(address: string) {
  return useQuery({
    queryKey: ["accountBalance", address],
    queryFn: () => getAccountBalance(address),
  });
}

export type AccountConnection = {
  address: string;
  dex: string | null;
  totalIn: number;
  totalOut: number;
  jettonImages: string[];
  name?: string;
};

export function useAccountConnections(address: string) {
  const { data: transfers } = useAddressTransfers(address);

  return useMemo(() => {
    if (!transfers) {
      return [];
    }

    const connections: AccountConnection[] = [];
    transfers.forEach((tx) => {
      const found = connections.find((c) => c.address === tx.cp);
      const conn = found ?? {
        address: tx.cp,
        dex: null,
        totalIn: 0,
        totalOut: 0,
        jettonImages: [],
      };

      if (!found) {
        connections.push(conn);
      }

      if (tx.symbol === "TON") {
        conn[tx.direction === "in" ? "totalIn" : "totalOut"] += tx.amount;
      }
      if (tx.icon && !conn.jettonImages.find((img) => img === tx.icon)) {
        conn.jettonImages.push(tx.icon);
      }
    });

    return connections;
  }, [transfers]);
}

export function useBalanceHistory(address: string) {
  return useQuery({
    queryKey: ["balanceHistory", address],
    queryFn: () => getAccountBalanceHistoryData(address),
    enabled: !!address,
  });
}