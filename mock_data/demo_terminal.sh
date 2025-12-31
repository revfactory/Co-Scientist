#!/bin/bash
# Project Volta - 터미널 데모 스크립트
# 사용법: ./demo_terminal.sh [속도]
# 속도: fast(0.3초), normal(0.8초), slow(1.5초)

SPEED=${1:-normal}

case $SPEED in
  fast)   DELAY=0.3 ;;
  slow)   DELAY=1.5 ;;
  *)      DELAY=0.8 ;;
esac

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
WHITE='\033[1;37m'
NC='\033[0m' # No Color

clear
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${WHITE}  Project Volta - AI Co-Scientist Electrolyte Screening${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
sleep 1

print_log() {
  echo -e "$1"
  sleep $DELAY
}

print_log "${BLUE}> [2024-12-31 09:00:01]${NC} Volta Agent initialized. Starting electrolyte screening..."
print_log "${BLUE}> [2024-12-31 09:00:01]${NC} Loading compound database: ${WHITE}15,847 candidates${NC}"
echo ""

print_log "${BLUE}> [2024-12-31 09:00:02]${NC} Trial_401: LiPF6-EC/PC, Conductivity: 9.8, Stability: 42, ${RED}Status: LOW${NC}"
print_log "${BLUE}> [2024-12-31 09:00:02]${NC} Trial_402: LiPF6-EC/DMC, Conductivity: 10.2, Stability: 45, ${YELLOW}Status: BASELINE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:03]${NC} Trial_403: LiFSI-EMC, Conductivity: 11.5, Stability: 62, ${GREEN}Status: PROMISING${NC}"
print_log "${BLUE}> [2024-12-31 09:00:03]${NC} Trial_404: LiClO4-EC, Conductivity: 8.1, Stability: 38, ${RED}Status: LOW${NC}"
print_log "${BLUE}> [2024-12-31 09:00:04]${NC} Trial_405: LiTFSI-DOL, Conductivity: 7.9, Stability: 68, ${YELLOW}Status: STABLE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:04]${NC} Trial_406: LiBF4-GBL, Conductivity: 5.4, Stability: 52, ${RED}Status: LOW${NC}"
print_log "${BLUE}> [2024-12-31 09:00:05]${NC} Trial_407: LiFSI-DMC, Conductivity: 10.8, Stability: 58, ${YELLOW}Status: MODERATE${NC}"

echo ""
print_log "${PURPLE}> [2024-12-31 09:00:05] [HYPOTHESIS]${NC} FSI-based salts showing consistent improvement over PF6..."
echo ""

print_log "${BLUE}> [2024-12-31 09:00:06]${NC} Trial_408: LiDFOB-EC, Conductivity: 8.9, Stability: 74, ${GREEN}Status: PROMISING${NC}"
print_log "${BLUE}> [2024-12-31 09:00:06]${NC} Trial_409: LiFSI-FEC, Conductivity: 11.2, Stability: 66, ${GREEN}Status: PROMISING${NC}"
print_log "${BLUE}> [2024-12-31 09:00:07]${NC} Trial_410: LiPF6-VC, Conductivity: 9.3, Stability: 71, ${YELLOW}Status: CANDIDATE${NC}"

echo ""
print_log "${CYAN}> [2024-12-31 09:00:07] [MD_SIM]${NC} Starting molecular dynamics simulation for top 5 candidates..."
echo ""

print_log "${BLUE}> [2024-12-31 09:00:08]${NC} Trial_411: LiFSI-EMC/FEC, Conductivity: 12.1, Stability: 68, ${GREEN}Status: HIGH_PERF${NC}"
print_log "${BLUE}> [2024-12-31 09:00:08]${NC} Trial_412: LiBOB-PC, Conductivity: 5.8, Stability: 82, ${YELLOW}Status: STABLE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:09]${NC} Trial_413: LiTFSI-DME, Conductivity: 8.4, Stability: 69, ${YELLOW}Status: MODERATE${NC}"

echo ""
print_log "${PURPLE}> [2024-12-31 09:00:09] [LITERATURE]${NC} Searching Nature Energy, Adv. Energy Mater., J. Electrochem. Soc..."
echo ""

print_log "${BLUE}> [2024-12-31 09:00:10]${NC} Trial_414: LiFSI-SN, Conductivity: 7.2, Stability: 85, ${GREEN}Status: HIGH_STABLE${NC}"

echo ""
print_log "${PURPLE}> [2024-12-31 09:00:10] [LITERATURE]${NC} ${WHITE}Found relevant paper: Nature Energy 2024 - Additive enhancement study${NC}"
echo ""

print_log "${BLUE}> [2024-12-31 09:00:11]${NC} Trial_415: LiPF6-PS, Conductivity: 9.0, Stability: 73, ${YELLOW}Status: CANDIDATE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:11]${NC} Trial_416: LiFSI-TFSI(IL), Conductivity: 5.1, Stability: 94, ${GREEN}Status: ULTRA_STABLE${NC}"

echo ""
print_log "${PURPLE}> [2024-12-31 09:00:12] [HYPOTHESIS]${NC} Additive A (2%) could enhance stability by ~30% based on literature..."
echo ""

print_log "${BLUE}> [2024-12-31 09:00:12]${NC} Trial_417: LiTFSI-PEO, Conductivity: 0.7, Stability: 97, ${CYAN}Status: SOLID_STATE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:13]${NC} Trial_418: LiFSI-DMC/VC, Conductivity: 10.5, Stability: 70, ${YELLOW}Status: CANDIDATE${NC}"
print_log "${BLUE}> [2024-12-31 09:00:13]${NC} Trial_419: LiDFOB-FEC, Conductivity: 9.6, Stability: 77, ${GREEN}Status: PROMISING${NC}"

echo ""
print_log "${YELLOW}> [2024-12-31 09:00:14] [ALERT]${NC} ${WHITE}Requesting human approval for additive experiment...${NC}"
sleep 2
print_log "${GREEN}> [2024-12-31 09:00:15] [APPROVED]${NC} Running Trial_420 with Additive A..."
echo ""

print_log "${BLUE}> [2024-12-31 09:00:15]${NC} Trial_420: LiFSI-FEC+A(2%), Conductivity: ${WHITE}13.8${NC}, Stability: ${WHITE}91${NC}, ${GREEN}${WHITE}Status: ***OPTIMAL***${NC}"

echo ""
sleep 1
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
print_log "${GREEN}> [2024-12-31 09:00:16] [RESULT] OPTIMAL CANDIDATE FOUND!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
print_log "${WHITE}  Compound:${NC} LiFSI-FEC/EMC + Additive A (2%)"
print_log "${WHITE}  Conductivity:${NC} 13.8 mS/cm ${GREEN}(+35% vs baseline)${NC}"
print_log "${WHITE}  Stability:${NC} 91/100 ${GREEN}(+102% vs baseline)${NC}"
print_log "${WHITE}  Predicted Cycle Life:${NC} ${GREEN}2,000 cycles${NC}"
print_log "${WHITE}  Temperature Range:${NC} -40°C to 80°C"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
print_log "${CYAN}> [2024-12-31 09:00:17]${NC} Ready to send synthesis command to lab robot. Awaiting approval..."
echo ""
