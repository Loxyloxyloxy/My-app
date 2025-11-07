import bgCafe from "@/assets/images/cafe.jpg"; // ☕️ ใช้รูปคาเฟ่เดิม (ปรับสไตล์ให้ดูเป็นพื้นที่ต้อนรับ)
import { ImageBackground } from 'expo-image'; // ใช้ตัวเดิม
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const index = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={bgCafe} 
        style={styles.imgBackground}
        resizeMode="cover"
      >
        {/* เพิ่ม Overlay สีส้มอ่อนโปร่งแสงเพื่อความอบอุ่น */}
        <View style={styles.overlay} /> 

        {/* จัดกลุ่มข้อความและปุ่มให้อยู่ตรงกลาง */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>The Zoo</Text> {/* 🐾 ชื่อร้านใหม่ */}
          <Text style={styles.subtitle}>
            พบกับเพื่อนซี้ขนปุยคนใหม่ หรือสินค้าสำหรับสัตว์เลี้ยงครบวงจร!
          </Text>

          {/* เพิ่มปุ่มกด */}
          <TouchableOpacity style={styles.button} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>

      </ImageBackground>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imgBackground: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  overlay: {
    // สีเหลืองทองโปร่งแสง (Gold Tint) เพื่อให้ดูสว่างและอบอุ่น
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(255, 215, 0, 0.2)', // Gold / Yellowish
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 20, 
  },
  title: { 
    // สีน้ำตาลเข้ม (Saddle Brown) ดูเป็นธรรมชาติ
    color: '#8B4513',
    fontSize: 55, // ใหญ่และโดดเด่น
    fontWeight: '900', 
    textAlign: 'center',
    marginBottom: 15, 
    // เพิ่มเงาสีขาวหนาเพื่อให้ข้อความดู "Pop" ออกมา
    textShadowColor: 'rgba(255, 255, 255, 1)', 
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 5,
  },
  subtitle: {
    // สีขาวครีม (Off-White)
    color: '#F8F8FF',
    fontSize: 22, // ขนาดใหญ่ขึ้นเล็กน้อย
    textAlign: 'center',
    opacity: 1, 
    marginBottom: 50, // เว้นระยะห่างจากปุ่ม
    fontWeight: '700',
    // เพิ่มเงาข้อความสีดำ
    textShadowColor: 'rgba(0, 0, 0, 0.7)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  button: {
    // สีเหลืองทอง/ส้มสดใส (Orange Red) ให้ความรู้สึกสนุกสนาน
    backgroundColor: '#FF8C00', 
    paddingVertical: 18, // ใหญ่ขึ้น
    paddingHorizontal: 50, // กว้างขึ้น
    borderRadius: 30, 
    // สร้างเงาให้ปุ่มดูนูนขึ้น
    shadowColor: "#000", 
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 15,
    borderWidth: 3, 
    borderColor: '#FFF', // ขอบสีขาวโดดเด่น
  },
  buttonText: {
    // ตัวอักษรสีขาว
    color: '#FFF', 
    fontSize: 18,
    fontWeight: '900', 
    letterSpacing: 1.5, 
    textShadowColor: 'rgba(0, 0, 0, 0.2)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  }
})
