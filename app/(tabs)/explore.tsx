import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// ใช้โลโก้เดิม
import logo from '@/assets/images/logo.png'

const explore = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {/* Group โลโก้และชื่อร้านให้อยู่แถวเดียวกัน และจัดกลาง */}
        <View style={styles.titleRow}>
          <Image 
            source={logo} 
            style={styles.logo} 
            resizeMode="contain" 
          />
          <Text style={styles.title}>Pet Paradise</Text> 
        </View>
        <Text style={styles.subtitle}>เพื่อนซี้ขนปุยรอคุณอยู่! หมวดหมู่สินค้าแนะนำ</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Dog Supplies (อาหารและของใช้สุนัข) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#FFDAB9' }]}>
            <Text style={styles.icon}>🐕</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>อุปกรณ์สำหรับสุนัข</Text>
            <Text style={styles.itemDescription}>อาหารพรีเมียม, เสื้อผ้า, และของเล่น</Text>
            <Text style={styles.itemPrice}>เริ่มต้น ฿120</Text>
          </View>
        </TouchableOpacity>

        {/* Cat Supplies (อาหารและของใช้แมว) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#E0FFFF' }]}>
            <Text style={styles.icon}>🐈</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>อุปกรณ์สำหรับแมว</Text>
            <Text style={styles.itemDescription}>ทรายแมว, คอนโด, และขนมขบเคี้ยว</Text>
            <Text style={styles.itemPrice}>เริ่มต้น ฿99</Text>
          </View>
        </TouchableOpacity>

        {/* Fish & Aquarium (ปลาและตู้ปลา) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#AFEEEE' }]}>
            <Text style={styles.icon}>🐠</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>ตู้ปลาและอุปกรณ์</Text>
            <Text style={styles.itemDescription}>ปลาสวยงาม, อาหารปลา, และเครื่องกรอง</Text>
            <Text style={styles.itemPrice}>เริ่มต้น ฿250</Text>
          </View>
        </TouchableOpacity>

        {/* Small Animals (สัตว์เล็ก) */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#F0FFF0' }]}>
            <Text style={styles.icon}>🐹</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สัตว์เลี้ยงขนาดเล็ก</Text>
            <Text style={styles.itemDescription}>แฮมสเตอร์, กระต่าย, อาหารและกรง</Text>
            <Text style={styles.itemPrice}>เริ่มต้น ฿80</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FFFA', 
  },
  header: {
    backgroundColor: '#FFA07A', 
    padding: 20, 
    paddingTop: 60, 
    alignItems: 'center', 
    borderBottomLeftRadius: 50, 
    borderBottomRightRadius: 50, 
    marginBottom: 25, 
    shadowColor: "#4682B4", 
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10, 
    justifyContent: 'center', 
    width: '100%', 
  },
  logo: {
    width: 50, 
    height: 50, 
    marginRight: 15, 
    borderRadius: 25, 
    borderWidth: 3, 
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    fontSize: 36, 
    fontWeight: '900', 
    color: '#8B4513', 
    textShadowColor: 'rgba(255, 255, 255, 0.9)', 
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 18, 
    color: '#1E90FF', 
    fontWeight: '600',
    textAlign: 'center', 
    paddingHorizontal: 20,
    marginBottom: 5,
  },
  menuContainer: {
    paddingHorizontal: 15,
  },
  menuCard: {
    backgroundColor: '#FFF',
    borderRadius: 25, 
    padding: 20, 
    marginBottom: 18, 
    flexDirection: 'row',
    shadowColor: '#7FFFD4', 
    shadowOffset: {
      width: 0,
      height: 4, 
    },
    shadowOpacity: 0.5,
    shadowRadius: 5.46,
    elevation: 8,
    borderWidth: 1, 
    borderColor: '#F5F5DC', 
  },
  iconContainer: {
    width: 80, 
    height: 80, 
    borderRadius: 20, 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20, 
  },
  icon: {
    fontSize: 45, 
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 22,
    fontWeight: '800', 
    color: '#483D8B', 
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 14,
    color: '#696969', 
    marginBottom: 5,
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FF4500', 
    letterSpacing: 0.8,
    textShadowColor: 'rgba(255, 255, 255, 0.5)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
})