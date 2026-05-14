import com.jakart.mikromers.model.Account;
import com.jakart.mikromers.model.types.AccountRole;
import com.jakart.mikromers.repository.AccountRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminInitializer {

  private final AccountRepository accountRepository;

  private final PasswordEncoder passwordEncoder;

  @PostConstruct
  public void init() {

    if (accountRepository.findByUsername("admin").isEmpty()) {

      Account admin = new Account();

      admin.setUsername("admin");

      admin.setPassword(passwordEncoder.encode("admin"));

      admin.setRole(AccountRole.ADMIN);

      accountRepository.save(admin);
    }
  }
}
